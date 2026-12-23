import { existsSync, readFileSync, readdirSync } from "node:fs";
import { basename, extname, join, relative, sep } from "node:path";

import {
  CODE_EXT,
  SKIP_DIRS,
  SOURCE_EXT,
  isGenerated,
  pkgRoot,
  targetDir,
} from "./gui-check-core";

// ---------------------------------------------------------------- helpers
const AGENT_FILES = new Set([
  "CLAUDE.md",
  "AGENTS.md",
  "GEMINI.md",
  "RULES.md",
  ".cursorrules",
  "copilot-instructions.md",
]);
// A1: agent instruction files are banned (match for walk).
export const isAgentFile = (name: string, rel: string): boolean =>
  AGENT_FILES.has(name) || rel.startsWith(".cursor/rules/");

export function walk(
  dir: string,
  ignore: readonly string[],
  out: string[] = [],
  match?: (name: string, rel: string) => boolean,
): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    const rel = relative(targetDir, path).split(sep).join("/");
    if (ignore.some((p) => rel === p || rel.startsWith(`${p}/`))) continue;
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(path, ignore, out, match);
    } else if (
      match === undefined
        ? SOURCE_EXT.has(extname(entry.name)) && !isGenerated(entry.name)
        : match(entry.name, rel)
    )
      out.push(path);
  }
  return out;
}

export function stripComments(text: string, ext: string): string {
  let out = text.replace(/\/\*[\s\S]*?\*\//g, " ");
  if (ext === ".html" || ext === ".mdx")
    out = out.replace(/<!--[\s\S]*?-->/g, " ");
  if (CODE_EXT.has(ext)) out = out.replace(/(^|[^:\\"'`])\/\/[^\n]*/g, "$1");
  return out;
}

// Exports of the gui build that is running this script (the installed package
// in a consumer, dist/ in the gui repo), so no list of component names is kept
// by hand. Deprecated names come from the JSDoc `@deprecated` tags in the d.ts.
function exportNames(dts: string): Set<string> {
  const names = new Set<string>();
  for (const m of dts.matchAll(/^export\s*\{([^}]*)\}/gm)) {
    for (const raw of (m[1] ?? "").split(",")) {
      const name = raw.trim();
      if (name === "" || name.startsWith("type ")) continue;
      names.add((name.split(/\s+as\s+/).pop() ?? name).trim());
    }
  }
  return names;
}

export interface GuiSurface {
  exported: Set<string>;
  deprecated: Set<string>;
  html: Set<string>;
  tokens: Set<string>;
}

export function guiSurface(): GuiSurface | null {
  const file = join(pkgRoot, "dist/index.d.ts");
  if (!existsSync(file)) return null;
  const dts = readFileSync(file, "utf8");
  const exported = exportNames(dts);
  const deprecated = new Set<string>();
  for (const m of dts.matchAll(
    /\/\*\*((?:(?!\*\/)[\s\S])*?)@deprecated((?:(?!\*\/)[\s\S])*?)\*\/\s*(?:declare\s+)?(?:const|function|class)\s+([A-Za-z_$][\w$]*)/g,
  )) {
    const name = m[3];
    if (name !== undefined && exported.has(name)) deprecated.add(name);
  }
  const htmlFile = join(pkgRoot, "dist/html.d.ts");
  const html = existsSync(htmlFile)
    ? exportNames(readFileSync(htmlFile, "utf8"))
    : new Set<string>();
  const themeFile = join(pkgRoot, "dist/theme.css");
  const tokens = new Set<string>();
  if (existsSync(themeFile)) {
    for (const m of readFileSync(themeFile, "utf8").matchAll(
      /^\s*(--[\w-]+)\s*:/gm,
    ))
      if (m[1] !== undefined) tokens.add(m[1]);
  }
  return { exported, deprecated, html, tokens };
}

// ---------------------------------------------------------------- results
export interface RuleResult {
  id: string;
  title: string;
  kinds: Record<string, number>;
  files: Record<string, number>;
  notes: string[];
  samples: Record<string, Set<string>>;
  unknown?: boolean;
}
export const results = new Map<string, RuleResult>();
export function rule(id: string, title: string): RuleResult {
  const existing = results.get(id);
  if (existing !== undefined) return existing;
  const created: RuleResult = {
    id,
    title,
    kinds: {},
    files: {},
    notes: [],
    samples: {},
  };
  results.set(id, created);
  return created;
}
export function hit(
  id: string,
  kind: string,
  file: string,
  sample?: string,
): void {
  const r = results.get(id);
  if (r === undefined)
    throw new Error(`gui-check: rule ${id} was never registered`);
  r.kinds[kind] = (r.kinds[kind] ?? 0) + 1;
  r.files[file] = (r.files[file] ?? 0) + 1;
  if (sample !== undefined && sample !== "")
    (r.samples[kind] ??= new Set()).add(sample);
}
export const total = (r: RuleResult): number =>
  Object.values(r.kinds).reduce((a, b) => a + b, 0);

// ---------------------------------------------------------------- rules
const PALETTE =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const UTIL =
  "bg|text|border|ring|fill|stroke|from|to|via|divide|outline|shadow|accent|caret|decoration";

const LITERALS: readonly (readonly [string, RegExp, string[]?])[] = [
  [
    "hex colour",
    /(?<![\w&(])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g,
    [".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".html"],
  ],
  ["rgb/hsl/oklch/oklab()", /\b(?:rgba?|hsla?|oklch|oklab)\(/g],
  [
    "tailwind palette class",
    new RegExp(`\\b(?:${UTIL})-(?:${PALETTE})-\\d{2,3}(?:/\\d+)?\\b`, "g"),
  ],
  [
    "white/black class",
    new RegExp(`\\b(?:${UTIL})-(?:white|black)(?:/\\d+)?(?![\\w-])`, "g"),
  ],
  ["text-[length]", /\btext-\[[\d.]+(?:px|rem|em)\]/g],
  [
    "leading/tracking-[length]",
    /\b(?:leading|tracking)-\[-?[\d.]+(?:px|rem|em)\]/g,
  ],
  [
    "other arbitrary length",
    /\b(?!text-|leading-|tracking-)[a-z][a-z-]*-\[-?[\d.]+(?:px|rem|em|vh|vw|dvh|ch)\]/g,
  ],
  ["duration/delay/ease-[..]", /\b(?:duration|delay|ease)-\[[^\]]+\]/g],
  ["duration-<n>", /\bduration-\d+\b/g],
];

export function ruleLiterals(file: string, text: string, ext: string): void {
  for (const [kind, re, only] of LITERALS) {
    if (only !== undefined && !only.includes(ext)) continue;
    for (const m of text.matchAll(re)) hit("E1", kind, file, m[0]);
  }
}

export function ruleTheme({
  file,
  text,
  ext,
  surface,
  selfMode,
}: {
  file: string;
  text: string;
  ext: string;
  surface: GuiSurface | null;
  selfMode: boolean;
}): void {
  if (ext !== ".css") {
    for (const _match of text.matchAll(/(?<![\w-])dark:[\w[(!-]/g))
      hit("E3", "dark: utility", file, "dark:");
  }
  if (ext === ".css" && !selfMode) {
    for (const m of text.matchAll(/^\s*(--[\w-]+)\s*:/gm)) {
      const token = m[1];
      if (token !== undefined && surface?.tokens.has(token) === true)
        hit("E3", "gui token redeclared", file, token);
    }
    for (const _match of text.matchAll(/(?<![\w-])color-scheme\s*:/g))
      hit("E3", "color-scheme set", file, "color-scheme");
  }
}

function pxOf(amount: string | undefined, unit: string | undefined): number {
  return unit === "px" ? Number(amount) : Number(amount) * 16;
}

export function ruleLegibility(file: string, text: string, ext: string): void {
  for (const m of text.matchAll(/\btext-\[(\d*\.?\d+)(px|rem)\]/g)) {
    const px = pxOf(m[1], m[2]);
    if (px < 11) hit("E5", "text below 11px", file, m[0]);
  }
  if (ext === ".css") {
    for (const m of text.matchAll(/font-size\s*:\s*(\d*\.?\d+)(px|rem)/g)) {
      const px = pxOf(m[1], m[2]);
      if (px < 11) hit("E5", "text below 11px", file, m[0]);
    }
  }
}

const IMPORT_RE =
  /import\s+(?:type\s+)?(?:[\w$]+\s*,\s*)?(?:\{([^}]*)\})?\s*(?:[\w$*\s]*)from\s*["'](@shcallaway\/gui[^"']*)["']/g;
const ROLE_EXEMPT = new Set(["Page", "Provider", "Context", "Props"]);
const lastWord = (name: string): string =>
  /[A-Z][a-z0-9]*$/.exec(name)?.[0] ?? name;

export function ruleDuplicates({
  file,
  raw,
  text,
  ext,
  surface,
}: {
  file: string;
  raw: string;
  text: string;
  ext: string;
  surface: GuiSurface;
}): void {
  for (const m of text.matchAll(IMPORT_RE)) {
    const from = m[2] ?? "";
    if (/^@shcallaway\/gui\/(?:dist|src)\b/.test(from))
      hit("E2", "deep import into the package", file, from);
    const named = m[1];
    if (from === "@shcallaway/gui" && named !== undefined && named !== "") {
      for (const part of named.split(",")) {
        const name = (
          part
            .trim()
            .replace(/^type\s+/, "")
            .split(/\s+as\s+/)[0] ?? ""
        ).trim();
        if (surface.deprecated.has(name))
          hit("E2", "deprecated gui import", file, name);
      }
    }
  }
  if (!CODE_EXT.has(ext)) return;
  const head = raw.split("\n").slice(0, 12).join("\n");
  if (/(?:copied|vendored|synced|ported)\s+from[^\n]*\bgui\b/i.test(head))
    hit("E2", "copied from gui header", file, "header");
  const imported = new Set<string>();
  for (const m of text.matchAll(IMPORT_RE)) {
    for (const part of (m[1] ?? "").split(","))
      imported.add(
        (
          part
            .trim()
            .split(/\s+as\s+/)
            .pop() ?? ""
        ).trim(),
      );
  }
  const defRe =
    /(?:^|[\s;])(?:function|class)\s+([A-Za-z_$][\w$]*)|(?:^|[\s;])(?:const|let)\s+([A-Za-z_$][\w$]*)\s*(?::[^=\n]+)?=\s*(?:React\.)?(?:memo\(|forwardRef\(|function\b|\([^)]*\)\s*(?::[^=\n]+)?=>|[a-z_$][\w$]*\s*=>)/gm;
  for (const m of text.matchAll(defRe)) {
    const name = m[1] ?? m[2];
    if (name === undefined || name === "") continue;
    if (
      surface.html.has(name) &&
      /^(?:render|escape|html|statusPage)/.test(name)
    ) {
      hit("E2", "vendored gui html renderer", file, name);
      continue;
    }
    if (!/^[A-Z]/.test(name) || imported.has(name)) continue;
    if (surface.exported.has(name))
      hit("E2", "local component named like a gui export", file, name);
    else {
      const word = lastWord(name);
      if (
        word !== name &&
        !ROLE_EXEMPT.has(word) &&
        surface.exported.has(word)
      ) {
        hit("E2", `local ${word}-like component`, file, name);
      }
    }
  }
}

const ARCHETYPES =
  /<(?:AppShell|DocsPage|ListPage|ReportPage|DetailPage|SettingsPage|FormPage|AuthScreen|AuthStatus|SitePage|Page)\b/;
const ROUTE_DIRS = new Set(["routes", "pages", "screens", "views"]);

export function ruleArchetype(
  file: string,
  rel: string,
  text: string,
  ext: string,
): void {
  if (ext !== ".tsx" && ext !== ".jsx") return;
  const parts = rel.split("/");
  const inRoutes =
    parts.slice(0, -1).some((p) => ROUTE_DIRS.has(p)) ||
    /(?:^|\/)app\/(?:.*\/)?page\.[jt]sx$/.test(rel);
  const name = basename(rel);
  const isRoute =
    inRoutes &&
    !/\.(?:test|stories)\./.test(name) &&
    !/^(?:_|index\.|layout\.|root\.|__)/.test(name);
  if (
    isRoute &&
    /export\s+default|export\s+(?:function|const)\s+[A-Z]/.test(text) &&
    !ARCHETYPES.test(text)
  ) {
    hit("E7", "route without a page template", file, name);
  }
}

// Match literal class strings on page landmarks/templates and raw route roots.
// Do not scan arbitrary descendants: centered dialogs, cards and illustrations are valid.
export function rulePageAlignment(
  file: string,
  text: string,
  ext: string,
): void {
  const js = ext === ".tsx" || ext === ".jsx";
  if (!js && ext !== ".html") return;
  const route =
    file
      .split("/")
      .slice(0, -1)
      .some((part) => ROUTE_DIRS.has(part)) ||
    /(?:^|\/)app\/(?:.*\/)?page\.[jt]sx$/.test(file);
  const tags =
    /<(main|Page|DocsPage|ListPage|ReportPage|DetailPage|SettingsPage|FormPage|div|section)\b([^<>]*)/g;
  for (const match of text.matchAll(tags)) {
    const [opening = "", tag, attrs = ""] = match;
    const index = match.index;
    if (
      (tag === "div" || tag === "section") &&
      (!js || !route || !/(?:\breturn|=>)\s*\(?\s*$/.test(text.slice(0, index)))
    )
      continue;
    const classes =
      /\sclass(?:Name)?\s*=\s*(?:\{\s*(?:cn|clsx|twMerge)\(\s*|\{\s*)?(["'`])([\s\S]*?)\1/.exec(
        attrs,
      )?.[2];
    if (classes === undefined || classes === "") continue;
    const utilities = classes
      .split(/\s+/)
      .map((part) => part.split(/:(?![^[]*\])/).at(-1) ?? "");
    if (
      utilities.some((part) => /^!?mx-auto!?$/.test(part)) &&
      utilities.some((part) => /^!?max-w-(?!none!?$)/.test(part))
    ) {
      hit(
        "E11",
        "page root sets a centered width; use a GUI page layout",
        file,
        opening.trim().split("\n")[0] ?? "",
      );
    }
  }
}
