import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, extname, join, relative } from "node:path";

import { targetDir } from "./gui-check-core";
import { hit } from "./gui-check-rules";

// ---------------------------------------------------------------- structural contracts (E12-E17)
// Each rule matches one documented contract in guidelines.md. They read
// JSX as text (no parser), so each is written to miss rather than over-match.

const PAGE_TEMPLATES =
  "Page|ListPage|DetailPage|ReportPage|SettingsPage|FormPage|DocsPage";

/** The start offset of a `matchAll` or `exec` match (always set for those). */
function at(m: RegExpMatchArray): number {
  return m.index ?? 0;
}

// The text of a JSX attribute's {...} value, braces balanced; null if absent.
function attrExpression(text: string, from: number): string | null {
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
function openingTag(text: string, index: number): string {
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
function elementBody(text: string, index: number, name: string): string {
  const head = openingTag(text, index);
  if (head.endsWith("/>")) return "";
  const start = index + head.length;
  const re = new RegExp(`<(/?)${name}\\b`, "g");
  re.lastIndex = start;
  let depth = 1;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m[1] !== undefined && m[1] !== "") depth -= 1;
    else if (!openingTag(text, at(m)).endsWith("/>")) depth += 1;
    if (depth === 0) return text.slice(start, at(m));
  }
  return text.slice(start);
}

const firstLine = (s: string): string =>
  (s.trim().split("\n")[0] ?? "").slice(0, 120);

// E12: pages have one fixed width and no width props.
export function ruleWidthProps(file: string, text: string, ext: string): void {
  if (ext !== ".tsx" && ext !== ".jsx") return;
  if (!text.includes("@shcallaway/gui")) return;
  const pages = new RegExp(`<(${PAGE_TEMPLATES})\\b`, "g");
  for (const m of text.matchAll(pages)) {
    const tag = openingTag(text, at(m));
    if (/\s(?:layout|size)\s*=/.test(tag))
      hit(
        "E12",
        "page width prop; pages have one fixed width",
        file,
        firstLine(tag),
      );
  }
}

// E13: a status is not an action. `action` holds the page's one thing you press.
const STATUS_TAG =
  /<(Badge|StatusDot|StatusLine|[A-Z]\w*(?:Indicator|Status|Badge))\b/;
export function ruleStatusInActions(
  file: string,
  text: string,
  ext: string,
): void {
  if (ext !== ".tsx" && ext !== ".jsx") return;
  if (!text.includes("@shcallaway/gui")) return;
  for (const m of text.matchAll(/\bactions?\s*=\s*\{/g)) {
    const expr = attrExpression(text, at(m));
    if (expr === null || expr === "") continue;
    const found = STATUS_TAG.exec(expr);
    if (found !== null)
      hit(
        "E13",
        "status in the action slot; put it in meta (or the queue's status)",
        file,
        `action={<${found[1] ?? ""} ...`,
      );
  }
}

// E14: FieldError is the validation line inside Field. Action results use ActionMessage.
export function ruleFieldError(file: string, text: string, ext: string): void {
  if (ext !== ".tsx" && ext !== ".jsx") return;
  if (
    !/import[^;]*\bFieldError\b[^;]*from\s*["']@shcallaway\/gui["']/.test(text)
  )
    return;
  for (const m of text.matchAll(/<FieldError\b/g)) {
    hit(
      "E14",
      "FieldError outside Field; use Field error= or ActionMessage",
      file,
      firstLine(openingTag(text, at(m))),
    );
  }
}

// E18: apps do not style gui. No `className` or `style` on a gui component:
// Polaris and Base UI restrict styling on composed parts, and every override
// is a place two apps can drift apart. Change the app's layout, not the part.
function attributeNames(tag: string): string[] {
  const names: string[] = [];
  let depth = 0;
  let quote = "";
  for (let i = 1; i < tag.length; i += 1) {
    const c = tag[i] ?? "";
    if (quote !== "") {
      if (c === quote) quote = "";
    } else if (depth > 0) {
      if (c === "{") depth += 1;
      else if (c === "}") depth -= 1;
      else if (c === '"' || c === "'" || c === "`") quote = c;
    } else if (c === "{") depth += 1;
    else if (c === '"' || c === "'") quote = c;
    else if (/\s/.test(tag[i - 1] ?? "") && /[A-Za-z_]/.test(c)) {
      const name = /^[\w:-]+/.exec(tag.slice(i))?.[0] ?? "";
      names.push(name);
      i += name.length - 1;
    }
  }
  return names;
}

export function ruleNoAppStyling(
  file: string,
  text: string,
  ext: string,
): void {
  if (ext !== ".tsx" && ext !== ".jsx") return;
  const imported = new Set<string>();
  for (const m of text.matchAll(
    /import\s+(?:type\s+)?\{([^}]*)\}\s+from\s*["']@shcallaway\/gui["']/g,
  )) {
    for (const raw of (m[1] ?? "").split(",")) {
      const name = (
        raw
          .trim()
          .split(/\s+as\s+/)
          .pop() ?? ""
      ).trim();
      if (/^[A-Z]/.test(name)) imported.add(name);
    }
  }
  if (imported.size === 0) return;
  const tags = new RegExp(`<(${[...imported].join("|")})\\b`, "g");
  for (const m of text.matchAll(tags)) {
    const tag = openingTag(text, at(m));
    const bad = attributeNames(tag).find(
      (n) => n === "className" || n === "style",
    );
    if (bad !== undefined)
      hit(
        "E18",
        `${bad} on a gui component; apps do not style gui, change the app's layout instead`,
        file,
        firstLine(tag),
      );
  }
}

// E16: a warning names its fix. A warning Alert with no action or link is a state (StatusLine) or noise.
export function ruleWarningWithoutFix(
  file: string,
  text: string,
  ext: string,
): void {
  if (ext !== ".tsx" && ext !== ".jsx") return;
  if (!text.includes("@shcallaway/gui")) return;
  for (const m of text.matchAll(/<Alert\b/g)) {
    const tag = openingTag(text, at(m));
    if (!/\b(?:variant|tone)\s*=\s*["']warning["']/.test(tag)) continue;
    const body = elementBody(text, at(m), "Alert");
    if (
      /<(AlertActions|Button|a|Link|TextLink|NavLink)\b|\bhref\s*=/.test(body)
    )
      continue;
    hit(
      "E16",
      "warning Alert without an action or link; name the fix, or use StatusLine for a state",
      file,
      firstLine(tag),
    );
  }
}

// E17: hand-built bulk selection over a list. DecisionQueue owns select-all, per-row and bulk decisions.
export function ruleHandBuiltQueue(
  file: string,
  text: string,
  ext: string,
): void {
  if (ext !== ".tsx" && ext !== ".jsx") return;
  if (!text.includes("@shcallaway/gui")) return;
  if (!/<Checkbox\b/.test(text) || !/<(?:DataListItem|ListRow)\b/.test(text))
    return;
  if (!/["'`>]\s*Select (?:all|first)\b/.test(text)) return;
  // Only a queue of decisions; a multi-select picker in a form is not one.
  if (!/\b(?:Approve|Deny|Accept|Reject|Decline)\b/.test(text)) return;
  hit(
    "E17",
    "hand-built select-all over list rows; use DecisionQueue",
    file,
    "Select all + Checkbox rows",
  );
}

export function ruleRootScroll(file: string, text: string, ext: string): void {
  if (/\bscrollbar-gutter\s*:|\bscrollbarGutter\s*:/.test(text))
    hit("E9", "scrollbar-gutter override", file, "scrollbar-gutter");
  const css =
    ext === ".css"
      ? [text]
      : [...text.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map(
          (m) => m[1] ?? "",
        );
  for (const source of css) {
    for (const [, selector = "", declarations = ""] of source.matchAll(
      /([^{}]+)\{([^{}]*)\}/g,
    )) {
      if (
        !selector.trim().startsWith("@") &&
        selector
          .split(",")
          .some((part) =>
            /^(?:html|body|:root)(?![\w-])(?:[.#:[][\S]*)?$/.test(part.trim()),
          ) &&
        /(?:^|;)\s*overflow(?:-[xy])?\s*:/.test(declarations)
      ) {
        hit("E9", "root overflow override", file, selector.trim());
      }
    }
  }
  for (const m of text.matchAll(
    /<(?:html|body)\b[^>]*\boverflow(?:-[xy])?[-:]\s*(?:hidden|clip|scroll|auto|visible)|\bdocument\.(?:body|documentElement)\.style\.overflow(?:[XY])?\s*=/g,
  )) {
    hit("E9", "root overflow override", file, m[0]);
  }
}

function frontendPackage(file: string): string {
  let dir = dirname(join(targetDir, file));
  while (dir !== targetDir && !existsSync(join(dir, "package.json")))
    dir = dirname(dir);
  const rel = relative(targetDir, dir);
  return rel === "" ? "." : rel;
}

export function ruleBaseStyles(
  sources: Iterable<readonly [string, string]>,
): void {
  const react = new Set<string>();
  const styled = new Set<string>();
  for (const [file, text] of sources) {
    if (
      /(?:\bfrom\s*|\bimport\s*\(\s*|\brequire\s*\(\s*)["']@shcallaway\/gui["']/.test(
        text,
      )
    )
      react.add(frontendPackage(file));
    if (
      /(?:@import\s+|\bimport\s+|\bimport\s*\(\s*|\bhref=)["']@shcallaway\/gui\/theme\.css["']/.test(
        text,
      )
    )
      styled.add(frontendPackage(file));
  }
  for (const dir of react)
    if (!styled.has(dir))
      hit(
        "E10",
        "React GUI package missing base styles",
        dir,
        "@shcallaway/gui/theme.css",
      );
}

// E4 only make sense inside the gui repo (they read src/ and baselines/).
const isHelper = (n: string): boolean =>
  n.endsWith("Variants") ||
  /^use[A-Z]/.test(n) ||
  ["cn", "syncSystemTheme"].includes(n);

export function ruleSurface(root: string): void {
  const src = join(root, "src");
  const indexTs = readFileSync(join(src, "index.ts"), "utf8");
  const names = new Set<string>();
  for (const m of indexTs.matchAll(/export\s*(type\s+)?\{([^}]*)\}/g)) {
    if (m[1] !== undefined && m[1] !== "") continue;
    for (const raw of (m[2] ?? "").split(",")) {
      const n = raw.trim();
      if (n === "" || n.startsWith("type ")) continue;
      names.add((n.split(/\s+as\s+/).pop() ?? n).trim());
    }
  }
  const stories = walkAll(src).filter((f) => f.endsWith(".stories.tsx"));
  const storyText = stories.map((f) => readFileSync(f, "utf8")).join("\n");
  for (const n of names) {
    if (isHelper(n)) continue;
    if (!new RegExp(`\\b${n}\\b`).test(storyText))
      hit("E4", "export without a story", "src/index.ts", n);
  }
  const layers = new Set([
    "Introduction",
    "Foundations",
    "Primitives",
    "Components",
    "Compositions",
    "Layouts",
    "Examples",
  ]);
  for (const f of stories) {
    const text = readFileSync(f, "utf8");
    const title = /title:\s*"([^"]+)"/.exec(text)?.[1];
    if (title === undefined || title === "") continue;
    if (!layers.has(title.split("/")[0] ?? ""))
      hit("E4", "story outside the layer order", relative(root, f), title);
  }
}
function walkAll(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) walkAll(p, out);
    else out.push(p);
  }
  return out;
}

// E19: apps ship no CSS of their own. The only stylesheet an app may have is a
// file that imports gui's (and Tailwind, plus `@source` paths for it); every
// other rule, `<style>` tag, `@apply` or CSS-in-JS import is app styling.
const STYLE_EXT = new Set([".css", ".scss", ".sass", ".less"]);
const CODE_FILE = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".html",
]);
const E19_SKIP = new Set([
  ".git",
  ".next",
  ".turbo",
  ".vercel",
  ".worktrees",
  ".cache",
  "node_modules",
  "dist",
  "build",
  "out",
  "coverage",
  "storybook-static",
  "vendor",
]);
const ALLOWED_IMPORT =
  /^@import\s+(?:url\()?["'](?:tailwindcss|@shcallaway\/gui\/[\w./-]+\.css|@fontsource[\w./@-]*)["']\)?(?:\s+layer\([\w.-]+\))?\s*;?$/;

function e19Files(
  dir: string,
  ignore: readonly string[],
  out: string[],
): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    const rel = relative(targetDir, path).split("/").join("/");
    if (ignore.some((p) => rel === p || rel.startsWith(`${p}/`))) continue;
    if (entry.isDirectory()) {
      if (!E19_SKIP.has(entry.name)) e19Files(path, ignore, out);
    } else out.push(path);
  }
  return out;
}

// Gui's own page stylesheet, copied into an app by a build script, is gui's.
const isGuiCopy = (text: string): boolean =>
  /^\/\*[^*]*Generated by[^*]*@shcallaway\/gui/.test(text);

export function ruleNoAppCss(ignore: readonly string[]): void {
  for (const path of e19Files(targetDir, ignore, [])) {
    const ext = extname(path);
    const rel = relative(targetDir, path);
    if (STYLE_EXT.has(ext)) {
      const raw = readFileSync(path, "utf8");
      if (isGuiCopy(raw)) continue;
      const body = raw.replace(/\/\*[\s\S]*?\*\//g, " ").trim();
      const bad = body
        .split(/;\s*(?:\n|$)/)
        .map((l) => l.trim())
        .filter((l) => l !== "")
        .find(
          (l) =>
            !ALLOWED_IMPORT.test(l) &&
            !/^@source\s+(?:not\s+)?["'][^"']+["']$/.test(l),
        );
      if (bad !== undefined)
        hit(
          "E19",
          "app stylesheet with its own rules; use gui parts",
          rel,
          bad.split("\n")[0],
        );
      continue;
    }
    if (!CODE_FILE.has(ext) || /\.(?:min|generated)\./.test(path)) continue;
    const raw = readFileSync(path, "utf8");
    const text =
      ext === ".html"
        ? raw.replace(/<!--[\s\S]*?-->/g, " ")
        : raw
            .replace(/\/\*[\s\S]*?\*\//g, " ")
            .replace(/(^|[^:\\"'`])\/\/[^\n]*/g, "$1");
    for (const m of text.matchAll(
      /<style\b[^>]*>([\s\S]*?)<\/style>|<style\b[^>]*>\{/g,
    )) {
      // gui's own renderers inline its token sheet; that block is gui's.
      if ((m[1] ?? "").includes("--background:")) continue;
      hit("E19", "<style> tag; use gui parts", rel, "<style>");
      break;
    }
    if (
      /from\s*["'](?:styled-components|@emotion\/[\w-]+|goober|@stitches\/[\w-]+|@linaria\/[\w-]+|@vanilla-extract\/css)["']/.test(
        text,
      )
    )
      hit("E19", "CSS-in-JS import; use gui parts", rel, "css-in-js");
  }
}
