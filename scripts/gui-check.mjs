#!/usr/bin/env node
// gui-check: the enforcement kit for @shcallaway/gui and every app that uses it.
// One zero-dependency file, shipped in the package (`gui-check` bin), so no
// consumer keeps its own copy of a rule. Report-only by default: it prints
// counts and never fails. `--ratchet` fails only when a count grew above the
// repo's committed baseline (.gui-check-baseline.json).
//
//   gui-check [dir]                    run every rule, print counts (exit 0)
//   gui-check --write-baseline         record the counts as the baseline
//   gui-check --ratchet                exit 1 if any count is above the baseline
//   gui-check --rules E1,E3            only these rules
//   gui-check --json                   machine-readable output
//   gui-check --top 10                 files listed per rule (default 5)
//   gui-check agents [--install]       check / install the agent instructions
//   gui-check fleet [--owner OWNER | --config FILE]   E6 across GitHub repositories (needs gh)
//
// Rules (ids follow the design-system plan, section "Enforcement"):
//   E1 literals    raw colour / size / motion values outside the token files
//   E2 duplicates  deprecated gui imports, local copies of gui components,
//                  vendored gui renderers, deep imports into the package
//   E3 theme       `dark:` utilities, redeclared gui tokens, color-scheme
//   E4 surface     (gui only) exports without a story, stories off the layer order
//   E5 legibility  text below 11px
//   E6 pin         the repo's gui pin versus the latest published version
//   E7 archetype   route files without a page template, eyebrows off marketing
//   V1 baselines   (gui only) golden screens without a committed screenshot
//   A1 agents      AGENTS.md missing or older than the shipped template
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const self = dirname(fileURLToPath(import.meta.url));
// scripts/ in the repo, dist/ in the published package: the package root is one up.
const pkgRoot = resolve(self, "..");
const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const kitVersion = readJson(join(pkgRoot, "package.json")).version;

const BASELINE_FILE = ".gui-check-baseline.json";
const CONFIG_FILE = ".gui-check.json";
const MARK_START = "<!-- gui:agents:start";
const MARK_END = "<!-- gui:agents:end -->";

const SKIP_DIRS = new Set([
  ".git", ".next", ".turbo", ".vercel", ".wrangler", ".worktrees", ".cache", ".storybook",
  "node_modules", "dist", "build", "out", "coverage", "storybook-static", "public", "vendor",
  "visual-report", "baselines",
]);
// .mdx is prose (this kit documents the very classes it forbids), so it is not scanned.
const SOURCE_EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".html"]);
const CODE_EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);
const isGenerated = (name) =>
  /\.(?:min|generated)\./.test(name) || name.endsWith(".d.ts") || name === "gui.css";

// ---------------------------------------------------------------- args
const argv = process.argv.slice(2);
const command = ["agents", "fleet"].includes(argv[0]) ? argv.shift() : "report";
const flag = (name) => argv.includes(`--${name}`);
const option = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : fallback;
};
const optionValues = new Set(["--rules", "--top", "--baseline", "--config", "--owner"]);
const positional = argv.filter((a, i) => !a.startsWith("--") && !optionValues.has(argv[i - 1]));
const targetDir = resolve(positional[0] ?? ".");

// ---------------------------------------------------------------- helpers
function walk(dir, ignore, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    const rel = relative(targetDir, path).split(sep).join("/");
    if (ignore.some((p) => rel === p || rel.startsWith(`${p}/`))) continue;
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(path, ignore, out);
    } else if (SOURCE_EXT.has(extname(entry.name)) && !isGenerated(entry.name)) out.push(path);
  }
  return out;
}

function stripComments(text, ext) {
  let out = text.replace(/\/\*[\s\S]*?\*\//g, " ");
  if (ext === ".html" || ext === ".mdx") out = out.replace(/<!--[\s\S]*?-->/g, " ");
  if (CODE_EXT.has(ext)) out = out.replace(/(^|[^:\\"'`])\/\/[^\n]*/g, "$1");
  return out;
}

const lineOf = (text, index) => text.slice(0, index).split("\n").length;

// Exports of the gui build that is running this script (the installed package
// in a consumer, dist/ in the gui repo), so no list of component names is kept
// by hand. Deprecated names come from the JSDoc `@deprecated` tags in the d.ts.
function exportNames(dts) {
  const names = new Set();
  for (const m of dts.matchAll(/^export\s*\{([^}]*)\}/gm)) {
    for (const raw of m[1].split(",")) {
      const name = raw.trim();
      if (!name || name.startsWith("type ")) continue;
      names.add(name.split(/\s+as\s+/).pop().trim());
    }
  }
  return names;
}

function guiSurface() {
  const file = join(pkgRoot, "dist/index.d.ts");
  if (!existsSync(file)) return null;
  const dts = readFileSync(file, "utf8");
  const exported = exportNames(dts);
  const deprecated = new Set();
  for (const m of dts.matchAll(/\/\*\*((?:(?!\*\/)[\s\S])*?)@deprecated((?:(?!\*\/)[\s\S])*?)\*\/\s*(?:declare\s+)?(?:const|function|class)\s+([A-Za-z_$][\w$]*)/g)) {
    if (exported.has(m[3])) deprecated.add(m[3]);
  }
  const htmlFile = join(pkgRoot, "dist/html.d.ts");
  const html = existsSync(htmlFile) ? exportNames(readFileSync(htmlFile, "utf8")) : new Set();
  const themeFile = join(pkgRoot, "dist/theme.css");
  const tokens = new Set();
  if (existsSync(themeFile)) {
    for (const m of readFileSync(themeFile, "utf8").matchAll(/^\s*(--[\w-]+)\s*:/gm)) tokens.add(m[1]);
  }
  return { exported, deprecated, html, tokens };
}

// ---------------------------------------------------------------- results
const results = new Map();
function rule(id, title) {
  if (!results.has(id)) results.set(id, { id, title, kinds: {}, files: {}, notes: [], samples: {} });
  return results.get(id);
}
function hit(id, kind, file, sample) {
  const r = results.get(id);
  r.kinds[kind] = (r.kinds[kind] ?? 0) + 1;
  r.files[file] = (r.files[file] ?? 0) + 1;
  if (sample) (r.samples[kind] ??= new Set()).add(sample);
}
const total = (r) => Object.values(r.kinds).reduce((a, b) => a + b, 0);

// ---------------------------------------------------------------- rules
const PALETTE =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const UTIL =
  "bg|text|border|ring|fill|stroke|from|to|via|divide|outline|shadow|accent|caret|decoration";

const LITERALS = [
  ["hex colour", /(?<![\w&(])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g, [".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".html"]],
  ["rgb/hsl/oklch/oklab()", /\b(?:rgba?|hsla?|oklch|oklab)\(/g],
  ["tailwind palette class", new RegExp(`\\b(?:${UTIL})-(?:${PALETTE})-\\d{2,3}(?:/\\d+)?\\b`, "g")],
  ["white/black class", new RegExp(`\\b(?:${UTIL})-(?:white|black)(?:/\\d+)?(?![\\w-])`, "g")],
  ["text-[length]", /\btext-\[[\d.]+(?:px|rem|em)\]/g],
  ["leading/tracking-[length]", /\b(?:leading|tracking)-\[-?[\d.]+(?:px|rem|em)\]/g],
  ["other arbitrary length", /\b(?!text-|leading-|tracking-)[a-z][a-z-]*-\[-?[\d.]+(?:px|rem|em|vh|vw|dvh|ch)\]/g],
  ["duration/delay/ease-[..]", /\b(?:duration|delay|ease)-\[[^\]]+\]/g],
  ["duration-<n>", /\bduration-\d+\b/g],
];

function ruleLiterals(file, text, ext) {
  for (const [kind, re, only] of LITERALS) {
    if (only && !only.includes(ext)) continue;
    for (const m of text.matchAll(re)) hit("E1", kind, file, m[0]);
  }
}

function ruleTheme(file, text, ext, surface, selfMode) {
  if (ext !== ".css") {
    for (const m of text.matchAll(/(?<![\w-])dark:[\w[(!-]/g)) hit("E3", "dark: utility", file, "dark:");
  }
  if (ext === ".css" && !selfMode) {
    for (const m of text.matchAll(/^\s*(--[\w-]+)\s*:/gm)) {
      if (surface?.tokens.has(m[1])) hit("E3", "gui token redeclared", file, m[1]);
    }
    for (const m of text.matchAll(/(?<![\w-])color-scheme\s*:/g)) hit("E3", "color-scheme set", file, "color-scheme");
  }
}

function ruleLegibility(file, text, ext) {
  for (const m of text.matchAll(/\btext-\[(\d*\.?\d+)(px|rem)\]/g)) {
    const px = m[2] === "px" ? Number(m[1]) : Number(m[1]) * 16;
    if (px < 11) hit("E5", "text below 11px", file, m[0]);
  }
  if (ext === ".css") {
    for (const m of text.matchAll(/font-size\s*:\s*(\d*\.?\d+)(px|rem)/g)) {
      const px = m[2] === "px" ? Number(m[1]) : Number(m[1]) * 16;
      if (px < 11) hit("E5", "text below 11px", file, m[0]);
    }
  }
}

const IMPORT_RE = /import\s+(?:type\s+)?(?:[\w$]+\s*,\s*)?(?:\{([^}]*)\})?\s*(?:[\w$*\s]*)from\s*["'](@shcallaway\/gui[^"']*)["']/g;
const ROLE_EXEMPT = new Set(["Page", "Provider", "Context", "Props"]);
const lastWord = (name) => name.match(/[A-Z][a-z0-9]*$/)?.[0] ?? name;

function ruleDuplicates(file, raw, text, ext, surface) {
  for (const m of text.matchAll(IMPORT_RE)) {
    const from = m[2];
    if (/^@shcallaway\/gui\/(?:dist|src)\b/.test(from)) hit("E2", "deep import into the package", file, from);
    if (from === "@shcallaway/gui" && m[1]) {
      for (const part of m[1].split(",")) {
        const name = part.trim().replace(/^type\s+/, "").split(/\s+as\s+/)[0].trim();
        if (surface.deprecated.has(name)) hit("E2", "deprecated gui import", file, name);
      }
    }
  }
  if (!CODE_EXT.has(ext)) return;
  const head = raw.split("\n").slice(0, 12).join("\n");
  if (/(?:copied|vendored|synced|ported)\s+from[^\n]*\bgui\b/i.test(head)) hit("E2", "copied from gui header", file, "header");
  const imported = new Set();
  for (const m of text.matchAll(IMPORT_RE)) {
    for (const part of (m[1] ?? "").split(",")) imported.add(part.trim().split(/\s+as\s+/).pop().trim());
  }
  const defRe = /(?:^|[\s;])(?:function|class)\s+([A-Za-z_$][\w$]*)|(?:^|[\s;])(?:const|let)\s+([A-Za-z_$][\w$]*)\s*(?::[^=\n]+)?=\s*(?:React\.)?(?:memo\(|forwardRef\(|function\b|\([^)]*\)\s*(?::[^=\n]+)?=>|[a-z_$][\w$]*\s*=>)/gm;
  for (const m of text.matchAll(defRe)) {
    const name = m[1] ?? m[2];
    if (!name) continue;
    if (surface.html.has(name) && /^(?:render|escape|html|statusPage)/.test(name)) {
      hit("E2", "vendored gui html renderer", file, name);
      continue;
    }
    if (!/^[A-Z]/.test(name) || imported.has(name)) continue;
    if (surface.exported.has(name)) hit("E2", "local component named like a gui export", file, name);
    else {
      const word = lastWord(name);
      if (word !== name && !ROLE_EXEMPT.has(word) && surface.exported.has(word)) {
        hit("E2", `local ${word}-like component`, file, name);
      }
    }
  }
}

const ARCHETYPES =
  /<(?:AppPage|DocsPage|MarketingPage|EntityListPage|ReportPage|DetailPage|AuthScreen|AuthStatus|Page)\b/;
const ROUTE_DIRS = new Set(["routes", "pages", "screens", "views"]);

function ruleArchetype(file, rel, text, ext) {
  if (ext !== ".tsx" && ext !== ".jsx") return;
  const parts = rel.split("/");
  const inRoutes = parts.slice(0, -1).some((p) => ROUTE_DIRS.has(p)) || /(?:^|\/)app\/(?:.*\/)?page\.[jt]sx$/.test(rel);
  const name = basename(rel);
  const isRoute = inRoutes && !/\.(?:test|stories)\./.test(name) && !/^(?:_|index\.|layout\.|root\.|__)/.test(name);
  if (isRoute && /export\s+default|export\s+(?:function|const)\s+[A-Z]/.test(text) && !ARCHETYPES.test(text)) {
    hit("E7", "route without a page template", file, name);
  }
  if (/\beyebrow\b/.test(text) && !/<MarketingPage\b/.test(text)) hit("E7", "eyebrow outside MarketingPage", file, "eyebrow");
}

// Match literal class strings on page landmarks/templates and raw route roots.
// Do not scan arbitrary descendants: centered dialogs, cards and illustrations are valid.
function rulePageAlignment(file, text, ext) {
  const js = ext === ".tsx" || ext === ".jsx";
  if (!js && ext !== ".html") return;
  const route = file.split("/").slice(0, -1).some((part) => ROUTE_DIRS.has(part)) || /(?:^|\/)app\/(?:.*\/)?page\.[jt]sx$/.test(file);
  const tags = /<(main|Page|AppPage|DocsPage|MarketingPage|EntityListPage|ReportPage|DetailPage|div|section)\b([^<>]*)/g;
  for (const { 0: opening, 1: tag, 2: attrs, index } of text.matchAll(tags)) {
    if ((tag === "div" || tag === "section") && (!js || !route || !/(?:\breturn|=>)\s*\(?\s*$/.test(text.slice(0, index)))) continue;
    if (tag === "Page" && /\barchetype\s*=\s*(?:\{\s*)?["'](?:auth|centered|container)["']/.test(attrs)) continue;
    const classes = /\sclass(?:Name)?\s*=\s*(?:\{\s*(?:cn|clsx|twMerge)\(\s*|\{\s*)?(["'`])([\s\S]*?)\1/.exec(attrs)?.[2];
    if (!classes) continue;
    const utilities = classes.split(/\s+/).map((part) => part.split(/:(?![^\[]*\])/).at(-1));
    if (utilities.some((part) => /^!?mx-auto!?$/.test(part)) && utilities.some((part) => /^!?max-w-(?!none!?$)/.test(part))) {
      hit("E11", "page root sets a centered width; use a GUI page layout", file, opening.trim().split("\n")[0]);
    }
  }
}

// ---------------------------------------------------------------- structural contracts (E12-E17)
// Each rule matches one documented contract in consumer-agents.md. They read
// JSX as text (no parser), so each is written to miss rather than over-match.

const PAGE_TEMPLATES = "AppPage|Page|EntityListPage|DetailPage|ReportPage|DocsPage|MarketingPage|AppFooter";

// The text of a JSX attribute's {...} value, braces balanced; null if absent.
function attrExpression(text, from) {
  const open = text.indexOf("{", from);
  if (open < 0) return null;
  let depth = 0;
  for (let i = open; i < text.length; i += 1) {
    if (text[i] === "{") depth += 1;
    else if (text[i] === "}") {
      depth -= 1;
      if (depth === 0) return text.slice(open + 1, i);
    }
  }
  return null;
}

// The opening tag starting at `index`, up to its closing `>` at depth 0 of braces.
function openingTag(text, index) {
  let depth = 0;
  for (let i = index; i < text.length; i += 1) {
    const c = text[i];
    if (c === "{") depth += 1;
    else if (c === "}") depth -= 1;
    else if (c === ">" && depth === 0) return text.slice(index, i + 1);
  }
  return text.slice(index);
}

// The element's body: from its opening tag to the matching close (same name, nesting counted).
function elementBody(text, index, name) {
  const head = openingTag(text, index);
  if (head.endsWith("/>")) return "";
  const start = index + head.length;
  const re = new RegExp(`<(/?)${name}\\b`, "g");
  re.lastIndex = start;
  let depth = 1;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m[1]) depth -= 1;
    else if (!openingTag(text, m.index).endsWith("/>")) depth += 1;
    if (depth === 0) return text.slice(start, m.index);
  }
  return text.slice(start);
}

const firstLine = (s) => s.trim().split("\n")[0].slice(0, 120);

// E12: the frame owns width. Pages and footers have no width props; AppFrame picks `frame`.
function ruleWidthProps(file, text, ext) {
  if (ext !== ".tsx" && ext !== ".jsx") return;
  if (!/@shcallaway\/gui/.test(text)) return;
  const pages = new RegExp(`<(${PAGE_TEMPLATES})\\b`, "g");
  for (const m of text.matchAll(pages)) {
    const tag = openingTag(text, m.index);
    if (/\barchetype\s*=\s*(?:\{\s*)?["'](?:auth|centered|container)["']/.test(tag)) continue;
    if (/\s(?:layout|size)\s*=/.test(tag)) hit("E12", "page width prop; the frame owns width (AppFrame frame)", file, firstLine(tag));
  }
  for (const m of text.matchAll(/<(AppFrame|AppHeader)\b/g)) {
    const tag = openingTag(text, m.index);
    if (/\swidth\s*=/.test(tag)) hit("E12", "frame width prop; use AppFrame frame=\"tool|data\"", file, firstLine(tag));
  }
}

// E13: a status is not an action. `actions` holds things you press.
const STATUS_TAG = /<(Badge|StatusDot|StatusLine|[A-Z]\w*(?:Indicator|Status|Badge))\b/;
function ruleStatusInActions(file, text, ext) {
  if (ext !== ".tsx" && ext !== ".jsx") return;
  if (!/@shcallaway\/gui/.test(text)) return;
  for (const m of text.matchAll(/\bactions\s*=\s*\{/g)) {
    const expr = attrExpression(text, m.index);
    if (!expr) continue;
    const found = STATUS_TAG.exec(expr);
    if (found) hit("E13", "status in an actions slot; put it in meta (or the queue's status)", file, `actions={<${found[1]} ...`);
  }
}

// E14: FieldError is the validation line inside Field. Action results use ActionMessage.
function ruleFieldError(file, text, ext) {
  if (ext !== ".tsx" && ext !== ".jsx") return;
  if (!/import[^;]*\bFieldError\b[^;]*from\s*["']@shcallaway\/gui["']/.test(text)) return;
  for (const m of text.matchAll(/<FieldError\b/g)) {
    hit("E14", "FieldError outside Field; use Field error= or ActionMessage", file, firstLine(openingTag(text, m.index)));
  }
}

// E15: a list row has at most two lines: title, then description OR meta.
function ruleRowDensity(file, text, ext) {
  if (ext !== ".tsx" && ext !== ".jsx") return;
  if (!/@shcallaway\/gui/.test(text)) return;
  for (const m of text.matchAll(/<ListRowContent\b/g)) {
    const body = elementBody(text, m.index, "ListRowContent");
    if (/<ListRowDescription\b/.test(body) && /<ListRowMeta\b/.test(body)) {
      hit("E15", "list row with description and meta (3 lines); keep one, move status/time to ListRowTrailing", file, "ListRowContent");
    }
  }
}

// E16: a warning names its fix. A warning Alert with no action or link is a state (StatusLine) or noise.
function ruleWarningWithoutFix(file, text, ext) {
  if (ext !== ".tsx" && ext !== ".jsx") return;
  if (!/@shcallaway\/gui/.test(text)) return;
  for (const m of text.matchAll(/<Alert\b/g)) {
    const tag = openingTag(text, m.index);
    if (!/\b(?:variant|tone)\s*=\s*["']warning["']/.test(tag)) continue;
    const body = elementBody(text, m.index, "Alert");
    if (/<(AlertActions|Button|a|Link|TextLink|NavLink)\b|\bhref\s*=/.test(body)) continue;
    hit("E16", "warning Alert without an action or link; name the fix, or use StatusLine for a state", file, firstLine(tag));
  }
}

// E17: hand-built bulk selection over a list. DecisionQueue owns select-all, per-row and bulk decisions.
function ruleHandBuiltQueue(file, text, ext) {
  if (ext !== ".tsx" && ext !== ".jsx") return;
  if (!/@shcallaway\/gui/.test(text)) return;
  if (!/<Checkbox\b/.test(text) || !/<(?:DataListItem|ListRow)\b/.test(text)) return;
  if (!/["'`>]\s*Select (?:all|first)\b/.test(text)) return;
  // Only a queue of decisions; a multi-select picker in a form is not one.
  if (!/\b(?:Approve|Deny|Accept|Reject|Decline)\b/.test(text)) return;
  hit("E17", "hand-built select-all over list rows; use DecisionQueue", file, "Select all + Checkbox rows");
}

// Static checks intentionally cover literal routes and JSX, not dynamic router
// configuration. Runtime exact-match suppression handles the latter.
function ruleNavBreadcrumbs(sources) {
  const destinations = new Set();
  const routes = new Map();
  const crumbPages = /<(?:AppPage|DetailPage|EntityListPage|ReportPage)\b[^>]*?\bbreadcrumbs\s*=/s;
  const normalize = (path) => path.replace(/\/+$/, "") || "/";
  for (const [file, text] of sources) {
    if (/<AppFrame\b/.test(text) && /\bnav\s*=/.test(text)) {
      for (const m of text.matchAll(/\b(?:to|href)\s*:\s*["'](\/(?!\/)[^"'?#]*)["']/g)) destinations.add(normalize(m[1]));
    }
    for (const m of text.matchAll(/<Route\b[^>]*?\bpath=["']([^"']+)["'][^>]*?\belement=\{\s*<([A-Z]\w*)\b([^>]*)/g)) {
      const [, path, name, props] = m;
      const records = routes.get(name) ?? [];
      records.push({ path: normalize(path), file, direct: crumbPages.test(`<${name}${props}`) });
      routes.set(name, records);
    }
  }
  for (const [name, records] of routes) {
    for (const { path, file, direct } of records) {
      if (!destinations.has(path)) continue;
      if (direct) hit("E8", "breadcrumbs on a top-level nav route", file, path);
      else if (records.every((route) => destinations.has(route.path))) {
        const owners = sources.filter(([, text]) => {
          const declaration = new RegExp(`^\\s*(?:export\\s+)?(?:function|const)\\s+${name}\\b`, "m").exec(text);
          if (!declaration) return false;
          const after = text.slice(declaration.index + declaration[0].length);
          const next = after.search(/^\s*(?:export\s+)?(?:function|const)\s+[A-Z]\w*/m);
          return crumbPages.test(next < 0 ? after : after.slice(0, next));
        });
        if (owners.length === 1) hit("E8", "breadcrumbs on a top-level nav route", owners[0][0], path);
      }
    }
  }
}

function ruleRootScroll(file, text, ext) {
  if (/\bscrollbar-gutter\s*:|\bscrollbarGutter\s*:/.test(text)) hit("E9", "scrollbar-gutter override", file, "scrollbar-gutter");
  const css = ext === ".css" ? [text] : [...text.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]);
  for (const source of css) {
    for (const [, selector, declarations] of source.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      if (!selector.trim().startsWith("@") && selector.split(",").some((part) => /^(?:html|body|:root)(?![\w-])(?:[.#:\[][\S]*)?$/.test(part.trim())) && /(?:^|;)\s*overflow(?:-[xy])?\s*:/.test(declarations)) {
        hit("E9", "root overflow override", file, selector.trim());
      }
    }
  }
  for (const m of text.matchAll(/<(?:html|body)\b[^>]*\boverflow(?:-[xy])?[-:]\s*(?:hidden|clip|scroll|auto|visible)|\bdocument\.(?:body|documentElement)\.style\.overflow(?:[XY])?\s*=/g)) {
    hit("E9", "root overflow override", file, m[0]);
  }
}

function frontendPackage(file) {
  let dir = dirname(join(targetDir, file));
  while (dir !== targetDir && !existsSync(join(dir, "package.json"))) dir = dirname(dir);
  return relative(targetDir, dir) || ".";
}

function ruleBaseStyles(sources) {
  const react = new Set();
  const styled = new Set();
  for (const [file, text] of sources) {
    if (/(?:\bfrom\s*|\bimport\s*\(\s*|\brequire\s*\(\s*)["']@shcallaway\/gui["']/.test(text)) react.add(frontendPackage(file));
    if (/(?:@import\s+|\bimport\s+|\bimport\s*\(\s*|\bhref=)["']@shcallaway\/gui\/theme\.css["']/.test(text)) styled.add(frontendPackage(file));
  }
  for (const dir of react) if (!styled.has(dir)) hit("E10", "React GUI package missing base styles", dir, '@shcallaway/gui/theme.css');
}

// E4 and V1 only make sense inside the gui repo (they read src/ and baselines/).
function ruleSurface(root) {
  const src = join(root, "src");
  const indexTs = readFileSync(join(src, "index.ts"), "utf8");
  const isHelper = (n) => /Variants$/.test(n) || /^use[A-Z]/.test(n) || ["cn", "syncSystemTheme"].includes(n);
  const names = new Set();
  for (const m of indexTs.matchAll(/export\s*(type\s+)?\{([^}]*)\}/g)) {
    if (m[1]) continue;
    for (const raw of m[2].split(",")) {
      const n = raw.trim();
      if (!n || n.startsWith("type ")) continue;
      names.add(n.split(/\s+as\s+/).pop().trim());
    }
  }
  const stories = walkAll(src).filter((f) => f.endsWith(".stories.tsx"));
  const storyText = stories.map((f) => readFileSync(f, "utf8")).join("\n");
  for (const n of names) {
    if (isHelper(n)) continue;
    if (!new RegExp(`\\b${n}\\b`).test(storyText)) hit("E4", "export without a story", "src/index.ts", n);
  }
  const layers = ["Introduction", "Foundations", "Primitives", "Components", "Compositions", "Layouts", "Golden"];
  const goldenIds = [];
  for (const f of stories) {
    const text = readFileSync(f, "utf8");
    const title = text.match(/title:\s*"([^"]+)"/)?.[1];
    if (!title) continue;
    if (!layers.includes(title.split("/")[0])) hit("E4", "story outside the layer order", relative(root, f), title);
    if (title.startsWith("Golden/")) goldenIds.push(`${slug(title)}--default`);
  }
  const dir = join(root, "baselines/golden");
  const have = existsSync(dir) ? new Set(readdirSync(dir)) : new Set();
  for (const id of goldenIds) {
    for (const viewport of ["390", "1440"]) {
      for (const theme of ["dark", "light"]) {
        const file = `${id}--${viewport}-${theme}.png`;
        if (!have.has(file)) hit("V1", "golden screen without a baseline", "baselines/golden", file);
      }
    }
  }
}
const slug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function walkAll(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) walkAll(p, out);
    else out.push(p);
  }
  return out;
}

// ---------------------------------------------------------------- E6
const parseVersion = (range) => {
  const m = String(range).match(/(\d+)\.(\d+)\.(\d+)/);
  return m ? { major: +m[1], minor: +m[2], patch: +m[3], text: m[0] } : null;
};

function registryToken() {
  for (const key of ["GH_PACKAGES_TOKEN", "NODE_AUTH_TOKEN", "GITHUB_TOKEN", "GH_TOKEN"]) {
    if (process.env[key]) return process.env[key];
  }
  try {
    return execFileSync("gh", ["auth", "token"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
}

async function latestPublished() {
  const token = registryToken();
  if (!token) return null;
  try {
    const res = await fetch("https://npm.pkg.github.com/@shcallaway%2fgui", {
      headers: { authorization: `Bearer ${token}`, accept: "application/vnd.npm.install-v1+json" },
    });
    if (!res.ok) return null;
    return parseVersion((await res.json())["dist-tags"]?.latest);
  } catch {
    return null;
  }
}

// A pin is stale when it is a major behind, or (0.x, where a caret never
// crosses a minor) more than one minor behind. On 1.x a caret floats minors.
function staleness(pin, latest, range) {
  if (latest.major > pin.major) return "major behind";
  if (latest.major === 0 || !/^[\^~]/.test(range.trim())) {
    return latest.minor - pin.minor > 1 ? `${latest.minor - pin.minor} minors behind` : null;
  }
  return null;
}

function findPins(files) {
  const pins = [];
  for (const file of files) {
    let pkg;
    try {
      pkg = readJson(file);
    } catch {
      continue;
    }
    for (const field of ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"]) {
      const range = pkg[field]?.["@shcallaway/gui"];
      if (range) pins.push({ file, field, range, pin: parseVersion(range) });
    }
  }
  return pins;
}

function walkPackageJson(dir, ignore, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    const rel = relative(targetDir, p).split(sep).join("/");
    if (ignore.some((x) => rel === x || rel.startsWith(`${x}/`))) continue;
    if (entry.isDirectory()) {
      if (![".git", "node_modules", ".worktrees", "dist", "build", ".next"].includes(entry.name)) walkPackageJson(p, ignore, out);
    } else if (entry.name === "package.json") out.push(p);
  }
  return out;
}

async function ruleVersionPin(ignore) {
  const r = results.get("E6");
  const pins = findPins(walkPackageJson(targetDir, ignore));
  if (!pins.length) {
    r.notes.push("no package.json in this repo depends on @shcallaway/gui");
    return;
  }
  const latest = await latestPublished();
  if (!latest) {
    r.notes.push("latest published version unknown (set GH_PACKAGES_TOKEN or run gh auth login); E6 not counted");
    r.unknown = true;
    return;
  }
  r.notes.push(`latest published: ${latest.text}`);
  for (const { file, range, pin } of pins) {
    const rel = relative(targetDir, file);
    if (!pin) continue;
    const why = staleness(pin, latest, range);
    r.notes.push(`${rel}: ${range}${why ? ` (${why})` : ""}`);
    if (why) hit("E6", "stale gui pin", rel, `${range} -> ${latest.text}`);
  }
}

// ---------------------------------------------------------------- A1 / agents
function templateBody() {
  const file = join(pkgRoot, "dist/consumer-agents.md");
  const alt = join(pkgRoot, "docs/consumer-agents.md");
  const path = existsSync(file) ? file : alt;
  if (!existsSync(path)) throw new Error(`agent template not found (${file})`);
  return readFileSync(path, "utf8").trim();
}
const agentsBlock = () =>
  `${MARK_START} gui-check ${kitVersion}; managed block, update with: bunx gui-check agents --install -->\n${templateBody()}\n${MARK_END}`;
const blockRe = new RegExp(`${MARK_START}[^\\n]*\\n([\\s\\S]*?)\\n${MARK_END}`);

function agentsStatus(dir) {
  const file = join(dir, "AGENTS.md");
  if (!existsSync(file)) return { file, state: "missing" };
  const text = readFileSync(file, "utf8");
  const m = text.match(blockRe);
  if (!m) return { file, state: "missing" };
  return { file, state: m[1].trim() === templateBody() ? "current" : "outdated", text };
}

function runAgents() {
  const status = agentsStatus(targetDir);
  if (flag("install")) {
    const block = agentsBlock();
    let next;
    if (status.state === "missing" && !existsSync(status.file)) next = `# Agent instructions\n\n${block}\n`;
    else if (status.state === "missing") next = `${readFileSync(status.file, "utf8").trimEnd()}\n\n${block}\n`;
    else next = status.text.replace(blockRe, () => block);
    writeFileSync(status.file, next);
    console.log(`${relative(process.cwd(), status.file) || "AGENTS.md"}: ${status.state === "current" ? "already current" : "gui block written"} (gui-check ${kitVersion})`);
    return;
  }
  console.log(`AGENTS.md gui block: ${status.state} (template from gui-check ${kitVersion})`);
  if (status.state !== "current") console.log("  install it with: bunx gui-check agents --install");
  if (flag("ratchet") && status.state !== "current") process.exit(1);
}

// ---------------------------------------------------------------- fleet
function gh(args) {
  return execFileSync("gh", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 1 << 26 });
}

async function runFleet() {
  const latest = await latestPublished();
  if (!latest) {
    console.error("latest published version unknown: set GH_PACKAGES_TOKEN or run gh auth login");
    process.exit(2);
  }
  const configPath = option("config", join(targetDir, CONFIG_FILE));
  const config = existsSync(configPath) || flag("config") ? readJson(configPath).fleet : undefined;
  const owner = option("owner");
  const repositories = config?.repositories;
  let scopes;
  if (owner || !repositories) {
    const login = owner ?? gh(["api", "user", "--jq", ".login"]).trim();
    if (!/^[\w-]+$/.test(login)) throw new Error("Expected a GitHub user or organization for --owner");
    scopes = [`user:${login}`];
  } else {
    if (!Array.isArray(repositories) || repositories.length === 0 ||
        repositories.some((repo) => typeof repo !== "string" || !/^[\w-]+\/[\w.-]+$/.test(repo))) {
      throw new Error('fleet.repositories must list GitHub repositories as "owner/repo"');
    }
    scopes = [...new Set(repositories)].map((repo) => `repo:${repo}`);
  }
  const found = scopes.flatMap((scope) =>
    JSON.parse(gh(["api", "-X", "GET", "search/code", "-f", `q="@shcallaway/gui" ${scope} filename:package.json`, "-f", "per_page=100"])).items,
  );
  const rows = [];
  for (const item of found) {
    const repo = item.repository.full_name;
    const body = JSON.parse(gh(["api", `repos/${repo}/contents/${item.path}`]));
    const pkg = JSON.parse(Buffer.from(body.content, "base64").toString("utf8"));
    for (const field of ["dependencies", "devDependencies", "peerDependencies"]) {
      const range = pkg[field]?.["@shcallaway/gui"];
      if (!range) continue;
      const pin = parseVersion(range);
      rows.push({ repo, path: item.path, range, why: pin ? staleness(pin, latest, range) : null });
    }
  }
  rows.sort((a, b) => a.repo.localeCompare(b.repo));
  console.log(`latest published: ${latest.text}; ${rows.length} pins (code search can miss repos)`);
  for (const r of rows) console.log(`  ${r.why ? "STALE" : "ok   "} ${r.repo}/${r.path}  ${r.range}${r.why ? `  ${r.why}` : ""}`);
  console.log(`E6: ${rows.filter((r) => r.why).length} stale of ${rows.length}`);
}

// ---------------------------------------------------------------- report
// Reported for review, never failing --ratchet (measured false positives).
const ADVISORY = new Set(["E16"]);
const RULES = {
  E1: "raw colour, size and motion literals outside the tokens",
  E2: "deprecated imports, local duplicates and vendored copies of gui",
  E3: "dark: utilities, redeclared gui tokens, color-scheme",
  E4: "gui surface: exports without a story, stories off the layer order",
  E5: "text below 11px",
  E6: "gui pin behind the latest published version",
  E7: "route files without a page template, eyebrows off marketing",
  E8: "breadcrumbs on top-level navigation routes",
  E9: "overrides of the document scroll contract",
  E10: "missing GUI base stylesheet",
  E11: "page roots with centered width caps",
  E12: "page or header width props (the frame owns width)",
  E13: "status passed as an action",
  E14: "FieldError used outside Field",
  E15: "list rows with more than two lines",
  E16: "warning alerts that name no fix (advisory)",
  E17: "hand-built bulk selection instead of DecisionQueue",
  V1: "golden screens without a committed screenshot baseline",
  A1: "agent instructions missing or outdated",
};

async function runReport() {
  if (!existsSync(targetDir)) {
    console.error(`no such directory: ${targetDir}`);
    process.exit(2);
  }
  const config = existsSync(join(targetDir, CONFIG_FILE)) ? readJson(join(targetDir, CONFIG_FILE)) : {};
  const ignore = (config.ignore ?? []).map((p) => p.replace(/\/$/, ""));
  const rootPkg = existsSync(join(targetDir, "package.json")) ? readJson(join(targetDir, "package.json")) : {};
  const selfMode = rootPkg.name === "@shcallaway/gui";
  const wanted = (option("rules", "") || Object.keys(RULES).join(",")).split(",").map((s) => s.trim().toUpperCase());
  const on = (id) => wanted.includes(id) && (!["E4", "V1"].includes(id) || selfMode) && (!["E6", "E7", "E2", "E8", "E9", "E10", "E11", "E12", "E13", "E14", "E15", "E16", "E17"].includes(id) || !selfMode);
  for (const id of Object.keys(RULES)) if (on(id)) rule(id, RULES[id]);

  const surface = selfMode ? null : guiSurface();
  if (on("E2") && !selfMode && !surface) {
    rule("E2").notes.push("gui dist/index.d.ts not found next to this script; E2 skipped");
  }
  const scanRoot = selfMode ? join(targetDir, "src") : targetDir;
  const selfSkip = selfMode
    ? ["foundations", "styles"].map((d) => join(scanRoot, d)).concat(join(scanRoot, "tokens.ts"), join(scanRoot, "html/theme-css.generated.ts"))
    : [];
  const files = walk(scanRoot, ignore).filter((f) => !selfSkip.some((s) => f === s || f.startsWith(s + sep)));

  const sources = [];
  for (const path of files) {
    const ext = extname(path);
    const rel = relative(targetDir, path).split(sep).join("/");
    const raw = readFileSync(path, "utf8");
    const text = stripComments(raw, ext);
    if (on("E8") || on("E10")) sources.push([rel, text]);
    if (on("E11")) rulePageAlignment(rel, text, ext);
    if (on("E12")) ruleWidthProps(rel, text, ext);
    if (on("E13")) ruleStatusInActions(rel, text, ext);
    if (on("E14")) ruleFieldError(rel, text, ext);
    if (on("E15")) ruleRowDensity(rel, text, ext);
    if (on("E16")) ruleWarningWithoutFix(rel, text, ext);
    if (on("E17")) ruleHandBuiltQueue(rel, text, ext);
    if (on("E9")) ruleRootScroll(rel, text, ext);
    if (on("E1")) ruleLiterals(rel, text, ext);
    if (on("E3")) ruleTheme(rel, text, ext, surface, selfMode);
    if (on("E5")) ruleLegibility(rel, text, ext);
    if (on("E2") && surface) ruleDuplicates(rel, raw, text, ext, surface);
    if (on("E7") && !selfMode && /@shcallaway\/gui/.test(raw + JSON.stringify(rootPkg))) ruleArchetype(rel, rel, text, ext);
  }
  if (on("E8")) ruleNavBreadcrumbs(sources);
  if (on("E10")) ruleBaseStyles(sources);
  if (on("E4") || on("V1")) {
    // E4 and V1 share one pass; drop the one that was not asked for afterwards.
    for (const id of ["E4", "V1"]) if (!results.has(id)) rule(id, RULES[id]);
    ruleSurface(targetDir);
    for (const id of ["E4", "V1"]) if (!on(id)) results.delete(id);
  }
  if (on("E6")) await ruleVersionPin(ignore);
  if (on("A1") && !selfMode) {
    const status = agentsStatus(targetDir);
    if (status.state !== "current") hit("A1", `AGENTS.md gui block ${status.state}`, "AGENTS.md", status.state);
  } else results.delete("A1");

  const counts = {};
  for (const r of results.values()) {
    if (r.unknown) continue;
    counts[r.id] = total(r);
    for (const [kind, n] of Object.entries(r.kinds)) counts[`${r.id}/${kind}`] = n;
  }
  const baselinePath = resolve(targetDir, option("baseline", BASELINE_FILE));

  if (flag("json")) {
    console.log(JSON.stringify({ gui_check: kitVersion, dir: targetDir, counts }, null, 2));
  } else {
    const top = Number(option("top", "5"));
    console.log(`gui-check ${kitVersion}  ${basename(targetDir)}${selfMode ? " (gui)" : ""}  ${files.length} files scanned  (report-only${flag("ratchet") ? ", ratchet" : ""})`);
    for (const r of results.values()) {
      console.log(`\n${r.id}  ${r.title}: ${r.unknown ? "n/a" : total(r)}`);
      for (const [kind, n] of Object.entries(r.kinds).sort((a, b) => b[1] - a[1])) {
        const sample = [...(r.samples[kind] ?? [])].slice(0, 4).join(", ");
        console.log(`    ${String(n).padStart(5)}  ${kind}${sample && r.id !== "E1" ? `  (${sample})` : ""}`);
      }
      const worst = Object.entries(r.files).sort((a, b) => b[1] - a[1]).slice(0, top);
      if (worst.length && r.id !== "E6") console.log(`    top files: ${worst.map(([f, n]) => `${f} ${n}`).join(", ")}`);
      for (const note of r.notes) console.log(`    note: ${note}`);
    }
  }

  if (flag("write-baseline")) {
    if (option("rules", "")) {
      console.error("\ngui-check: --write-baseline records every rule; drop --rules");
      process.exit(2);
    }
    writeFileSync(baselinePath, `${JSON.stringify({ guiCheck: kitVersion, counts }, null, 2)}\n`);
    console.log(`\nbaseline written: ${relative(process.cwd(), baselinePath)}`);
  } else if (existsSync(baselinePath)) {
    const base = readJson(baselinePath).counts ?? {};
    // E6 depends on what was published last, not on this repo's code, so it is
    // reported but never gates --ratchet. Advisory rules (E16) are judgment
    // calls with known false positives: reported, never gating.
    const grew = Object.entries(counts)
      .filter(([key, n]) => !key.startsWith("E6") && !ADVISORY.has(key.split("/")[0]) && n > (base[key] ?? 0))
      .map(([key, n]) => `${key}: ${base[key] ?? 0} -> ${n}`);
    const shrank = Object.entries(base).filter(([key, n]) => (counts[key] ?? 0) < n).length;
    if (!flag("json")) {
      console.log(`\nbaseline ${relative(process.cwd(), baselinePath)}: ${grew.length ? `${grew.length} above` : "none above"}${shrank ? `, ${shrank} improved (run --write-baseline to lock it in)` : ""}`);
      for (const line of grew) console.log(`    above baseline  ${line}`);
    }
    if (flag("ratchet") && grew.length) {
      console.error(`\ngui-check --ratchet: ${grew.length} count(s) grew above the baseline`);
      process.exit(1);
    }
  } else if (flag("ratchet")) {
    console.error(`\ngui-check --ratchet: no baseline at ${baselinePath}; create one with --write-baseline`);
    process.exit(2);
  } else if (!flag("json")) {
    console.log(`\nno baseline yet: run gui-check --write-baseline and commit ${BASELINE_FILE}`);
  }
}

if (command === "agents") runAgents();
else if (command === "fleet") await runFleet();
else await runReport();
