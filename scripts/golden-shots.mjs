#!/usr/bin/env node
// Golden-screen screenshot baseline. Renders every `Golden/*` Default story
// at 390 and 1440 px wide, dark and light, and diffs it against the committed
// PNGs in baselines/golden/. This is a screenshot diff, not a test: it is
// report-only (exit 0) unless --strict, and CI uploads visual-report/ as an
// artifact for review.
//
//   node scripts/golden-shots.mjs                 build output in storybook-static/
//   node scripts/golden-shots.mjs --url <url>     an already running Storybook
//   node scripts/golden-shots.mjs --update        write the current renders as the baseline
//   node scripts/golden-shots.mjs --only <id>     one story id (substring match)
//   node scripts/golden-shots.mjs --strict        exit 1 when a diff exceeds --max-diff (%)
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import pixelmatch from "pixelmatch";
import { chromium } from "playwright-core";
import { PNG } from "pngjs";

const root = resolve(fileURLToPath(import.meta.url), "../..");
const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`);
const opt = (n, d) => (args.includes(`--${n}`) ? args[args.indexOf(`--${n}`) + 1] : d);

const baselineDir = join(root, "baselines/golden");
const reportDir = join(root, "visual-report");
const viewports = [
  { name: "390", width: 390, height: 844 },
  { name: "1440", width: 1440, height: 900 },
];
const themes = ["dark", "light"];
const maxDiffPercent = Number(opt("max-diff", "0.1"));
const only = opt("only", "");

const types = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".woff": "font/woff", ".png": "image/png", ".ico": "image/x-icon", ".map": "application/json" };

function serve(dir) {
  const server = createServer((req, res) => {
    const path = join(dir, decodeURIComponent(new URL(req.url, "http://x").pathname));
    const file = existsSync(path) && statSync(path).isDirectory() ? join(path, "index.html") : path;
    if (!file.startsWith(dir) || !existsSync(file)) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" }).end(readFileSync(file));
  });
  return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok({ server, url: `http://127.0.0.1:${server.address().port}` })));
}

let served;
let base = opt("url", "");
if (!base) {
  const dir = join(root, "storybook-static");
  if (!existsSync(join(dir, "index.json"))) {
    console.error("storybook-static/index.json not found: run `bun run build-storybook` or pass --url");
    process.exit(2);
  }
  served = await serve(dir);
  base = served.url;
}
base = base.replace(/\/$/, "");

const index = await (await fetch(`${base}/index.json`)).json();
const ids = Object.values(index.entries)
  .filter((e) => e.type === "story" && e.title.startsWith("Golden/") && e.id.endsWith("--default"))
  .map((e) => e.id)
  .filter((id) => id.includes(only));
if (!ids.length) {
  console.error("no Golden/* Default stories in the index");
  process.exit(2);
}

const jobs = ids.flatMap((id) => viewports.flatMap((vp) => themes.map((theme) => ({ id, vp, theme, key: `${id}--${vp.name}-${theme}` }))));
const browser = await chromium.launch({
  ignoreDefaultArgs: ["--hide-scrollbars"],
  args: ["--disable-features=OverlayScrollbar"],
});
const positions = new Map();
const stableShort = "golden-stable-short--default";
const stableLong = "golden-stable-long--default";

const alignedReading = "golden-aligned-reading--default";
const alignedCanvas = "golden-aligned-canvas--default";

async function checkPageAlignment(page, job) {
  const layout = await page.evaluate(() => {
    const rect = (selector) => document.querySelector(selector).getBoundingClientRect();
    const body = rect('[data-slot="page-body"]');
    return {
      brand: rect('[data-slot="app-frame"] > header > div > :first-child').left,
      title: rect('main h1').left,
      content: body.left,
      contentWidth: body.width,
    };
  });
  if (layout.brand !== layout.title || layout.title !== layout.content) {
    throw new Error(`Brand, title and content are not aligned: ${JSON.stringify(layout)}`);
  }
  positions.set(job.key, layout);
}

async function geometry(page) {
  return page.evaluate(() => ({
    header: document.querySelector('[data-slot="app-frame"] > header > div').getBoundingClientRect().x,
    title: document.querySelector('main h1').getBoundingClientRect().x,
    y: document.querySelector('main h1').getBoundingClientRect().y,
    content: document.querySelector('[data-slot="page-body"]').getBoundingClientRect().x,
    width: document.documentElement.getBoundingClientRect().width,
    gutter: innerWidth - document.documentElement.getBoundingClientRect().width,
    scrolls: document.documentElement.scrollHeight > innerHeight,
    crumbs: Boolean(document.querySelector('[aria-label="Breadcrumb"]')),
  }));
}

function positionsMatch(a, b) {
  return ["header", "title", "y", "content", "width", "gutter"].every((key) => a[key] === b[key]);
}

async function checkStablePage(page, job) {
  const initial = await geometry(page);
  if (initial.gutter <= 0 || initial.crumbs || initial.scrolls !== (job.id === stableLong)) {
    throw new Error(`Invalid classic-scrollbar fixture: ${JSON.stringify(initial)}`);
  }
  await page.getByRole("button", { name: "About" }).click();
  await page.waitForSelector('body[data-scroll-locked]', { state: "attached" });
  if (!positionsMatch(initial, await geometry(page))) throw new Error("Dialog scroll lock moved the page");
  await page.keyboard.press("Escape");
  await page.waitForSelector('body[data-scroll-locked]', { state: "detached" });
  if (job.id === stableShort) {
    const toggle = page.getByRole("button", { name: "Toggle rows" });
    await toggle.click();
    const grown = await geometry(page);
    if (!grown.scrolls || !positionsMatch(initial, grown)) throw new Error("Growing a short page moved its frame");
    await toggle.click();
    const change = page.getByRole("button", { name: "Change state" });
    const body = page.locator('[data-slot="page-body"]');
    const height = (await body.boundingBox()).height;
    for (const state of ["loading", "error", "ready"]) {
      await change.click();
      if (!positionsMatch(initial, await geometry(page)) || (await body.boundingBox()).height !== height) {
        throw new Error(`Switching the body to ${state} moved the page`);
      }
    }
  }
  positions.set(job.key, initial);
}
const results = [];
const freeze = "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}";

async function render(job) {
  const context = await browser.newContext({ viewport: { width: job.vp.width, height: job.vp.height }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  try {
    await page.goto(`${base}/iframe.html?id=${job.id}&viewMode=story&globals=theme:${job.theme}`, { waitUntil: "load" });
    await page.addStyleTag({ content: freeze });
    await page.waitForFunction(() => document.querySelector("#storybook-root")?.children.length > 0, null, { timeout: 20000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(600);
    const screenshot = await page.screenshot({ fullPage: true, type: "png" });
    if (job.id === stableShort || job.id === stableLong) await checkStablePage(page, job);
    if (job.id === alignedReading || job.id === alignedCanvas) await checkPageAlignment(page, job);
    return screenshot;
  } finally {
    await context.close();
  }
}

function compare(job, buffer) {
  const baseFile = join(baselineDir, `${job.key}.png`);
  if (!existsSync(baseFile)) return { ...job, status: "no-baseline", diffPercent: null };
  const a = PNG.sync.read(readFileSync(baseFile));
  const b = PNG.sync.read(buffer);
  if (a.width !== b.width || a.height !== b.height) {
    return { ...job, status: "size-changed", diffPercent: 100, note: `${a.width}x${a.height} -> ${b.width}x${b.height}` };
  }
  const diff = new PNG({ width: a.width, height: a.height });
  const n = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.1 });
  const diffPercent = (n / (a.width * a.height)) * 100;
  if (n) writeFileSync(join(reportDir, "diff", `${job.key}.png`), PNG.sync.write(diff));
  return { ...job, status: diffPercent > maxDiffPercent ? "changed" : "same", diffPercent };
}

rmSync(reportDir, { recursive: true, force: true });
for (const d of ["current", "diff"]) mkdirSync(join(reportDir, d), { recursive: true });
if (flag("update")) mkdirSync(baselineDir, { recursive: true });

const queue = [...jobs];
async function worker() {
  for (let job = queue.shift(); job; job = queue.shift()) {
    let buffer;
    for (let attempt = 0; attempt < 3 && !buffer; attempt++) {
      try {
        buffer = await render(job);
      } catch (error) {
        if (attempt === 2) results.push({ ...job, status: "render-failed", diffPercent: null, note: String(error.message).split("\n")[0] });
      }
    }
    if (!buffer) continue;
    writeFileSync(join(reportDir, "current", `${job.key}.png`), buffer);
    if (flag("update")) {
      writeFileSync(join(baselineDir, `${job.key}.png`), buffer);
      results.push({ ...job, status: "updated", diffPercent: null });
    } else results.push(compare(job, buffer));
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
for (const job of jobs.filter((job) => job.id === stableShort)) {
  const short = positions.get(job.key);
  const longKey = job.key.replace(stableShort, stableLong);
  const long = positions.get(longKey);
  if (short && long && !positionsMatch(short, long)) {
    results.push({ ...job, status: "render-failed", note: `Short and long page frames differ: ${JSON.stringify({ short, long })}` });
  }
}
for (const job of jobs.filter((job) => job.id === alignedReading)) {
  const reading = positions.get(job.key);
  const canvas = positions.get(job.key.replace(alignedReading, alignedCanvas));
  if (!reading || !canvas) continue;
  const widthsMatch = job.vp.width < 768 ? reading.contentWidth === canvas.contentWidth : reading.contentWidth < canvas.contentWidth;
  if (reading.brand !== canvas.brand || !widthsMatch) {
    results.push({ ...job, status: "render-failed", note: `Reading and canvas frame mismatch: ${JSON.stringify({ reading, canvas })}` });
  }
}
writeFileSync(join(reportDir, "layout.json"), `${JSON.stringify(Object.fromEntries(positions), null, 2)}\n`);
await browser.close();
served?.server.close();

results.sort((x, y) => x.key.localeCompare(y.key));
writeFileSync(join(reportDir, "report.json"), `${JSON.stringify(results, null, 2)}\n`);
const count = (s) => results.filter((r) => r.status === s).length;
for (const r of results) {
  if (r.status !== "same") console.log(`${r.status.padEnd(13)} ${r.key}${r.diffPercent != null ? `  ${r.diffPercent.toFixed(2)}%` : ""}${r.note ? `  ${r.note}` : ""}`);
}
const stale = existsSync(baselineDir) ? readdirSync(baselineDir).filter((f) => !jobs.some((j) => `${j.key}.png` === f)) : [];
console.log(`golden screens: ${ids.length} stories x ${viewports.length} widths x ${themes.length} themes = ${jobs.length} shots`);
console.log(`  same ${count("same")}  changed ${count("changed")}  size-changed ${count("size-changed")}  no-baseline ${count("no-baseline")}  updated ${count("updated")}  render-failed ${count("render-failed")}  (threshold ${maxDiffPercent}% of pixels)`);
if (stale.length) console.log(`  baselines with no story: ${stale.join(", ")}`);
console.log(`  report: visual-report/ (current/, diff/, report.json)`);
const bad = results.filter((r) => ["changed", "size-changed", "render-failed"].includes(r.status)).length;
if (flag("strict") && (bad || count("no-baseline"))) process.exit(1);
