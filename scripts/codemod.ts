#!/usr/bin/env node
// gui-codemod: moves an app to the current @shcallaway/gui major.
//
// 3.0.0 (frame owns width): removes `layout=` and `size=` from page templates
// and AppFooter, and `width=` from AppFrame/AppHeader; every page now fills the
// app's one frame. Listed for a person: pick `AppFrame frame="tool|data"`
// once per app; AppAccountMenu children are now menu items; a status passed
// in `actions` moves to `meta`; FieldError outside Field becomes ActionMessage.
//
// 2.0.0, moving from 1.x:
// 2.0.0 removed every name that was `@deprecated` in 1.x. This rewrites the
// ones that have a one-to-one replacement and lists the rest, so no app has to
// find them by hand. Zero dependencies, one file, shipped in the package.
//
//   gui-codemod [dir]            dry run: list every change, touch nothing
//   gui-codemod [dir] --write    apply the rewrites
//
// Rewritten (same props, same markup unless noted):
//   Modal -> Dialog (ModalProps -> DialogProps)
//   StatusToast -> <Toast variant="pill"> (StatusToastProps -> ToastProps)
//   CenteredPage / AuthPage / AppContainer -> <Page archetype="centered|auth|container">
//   PageHeading -> PageHeader (the two-level markup now renders only with actions)
//   <StatusDot tone="muted|destructive"> -> tone="neutral|danger"
// Listed for a manual fix (no one-to-one replacement):
//   SectionTitle -> SectionHeader title, AppShell -> AppFrame nav,
//   CommandPalette, CommandMenu, Popover, Switch, RadioGroup, Skeleton (deleted)
import {
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { extname, join, relative, resolve, sep } from "node:path";

const argv = process.argv.slice(2);
const write = argv.includes("--write");
const root = resolve(argv.find((a) => !a.startsWith("--")) ?? ".");
const SKIP = new Set([
  ".git",
  "node_modules",
  "dist",
  "build",
  ".next",
  ".vercel",
  "coverage",
  "storybook-static",
]);
const EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs"]);

const PAGE: Record<string, string> = {
  CenteredPage: "centered",
  AuthPage: "auth",
  AppContainer: "container",
};
const RENAME: Record<string, string> = {
  Modal: "Dialog",
  ModalProps: "DialogProps",
  StatusToast: "Toast",
  StatusToastProps: "ToastProps",
  PageHeading: "PageHeader",
  PageHeadingProps: "PageHeaderProps",
};
const MANUAL: Record<string, string> = {
  SectionTitle: 'use <SectionHeader title="..." /> (or a plain heading)',
  AppShell: "use <AppFrame nav={...}>",
  CommandPalette: "removed, no replacement",
  CommandMenu: "removed, no replacement",
  CommandPaletteItem: "removed, no replacement",
  Popover: "removed, no replacement (use Radix Popover directly)",
  PopoverTrigger: "removed, no replacement",
  PopoverContent: "removed, no replacement",
  PopoverAnchor: "removed, no replacement",
  PopoverClose: "removed, no replacement",
  Switch: "removed, no replacement (use Checkbox)",
  RadioGroup: "removed, no replacement (use ToggleGroup or Radix RadioGroup)",
  RadioGroupItem: "removed, no replacement",
  Skeleton: "removed, no replacement",
};

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP.has(entry.name)) walk(path, out);
    } else if (EXT.has(extname(entry.name))) out.push(path);
  }
  return out;
}

const IMPORT_RE =
  /import\s+(type\s+)?\{([^}]*)\}\s*from\s*(["'])@shcallaway\/gui\3/g;

/** 1. Imports: rename, swap page wrappers for Page, drop duplicates. */
function rewriteImports(
  source: string,
  wanted: Set<string>,
  notes: string[],
  manual: string[],
): string {
  return source.replace(
    IMPORT_RE,
    (
      whole: string,
      typeKw: string | undefined,
      list: string | undefined,
      quote: string | undefined,
    ) => {
      const names = (list ?? "")
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s !== "");
      const next: string[] = [];
      for (const raw of names) {
        const isType = /^type\s+/.test(raw);
        const [name = "", alias] = raw
          .replace(/^type\s+/, "")
          .split(/\s+as\s+/);
        const renamed = RENAME[name];
        const manualNote = MANUAL[name];
        if (PAGE[name] !== undefined) {
          wanted.add(name);
          next.push("Page");
          notes.push(`import ${name} -> Page`);
        } else if (renamed !== undefined) {
          wanted.add(name);
          next.push(
            `${isType ? "type " : ""}${renamed}${alias === undefined ? "" : ` as ${alias}`}`,
          );
          notes.push(`import ${name} -> ${renamed}`);
        } else {
          if (manualNote !== undefined) manual.push(`${name}: ${manualNote}`);
          next.push(raw);
        }
      }
      if (next.every((n, i) => n === names[i])) return whole;
      const unique = [...new Set(next)];
      return `import ${typeKw ?? ""}{ ${unique.join(", ")} } from ${quote ?? ""}@shcallaway/gui${quote ?? ""}`;
    },
  );
}

/** 2. JSX tags and type names. */
function renameTags(
  source: string,
  wanted: Set<string>,
  notes: string[],
): string {
  let out = source;
  for (const name of Object.keys(PAGE)) {
    if (!wanted.has(name)) continue;
    const archetype = PAGE[name] ?? "";
    out = out.replace(new RegExp(`<${name}(?=[\\s>/])`, "g"), () => {
      notes.push(`<${name}> -> <Page archetype="${archetype}">`);
      return `<Page archetype="${archetype}"`;
    });
    out = out.replace(new RegExp(`</${name}>`, "g"), "</Page>");
  }
  if (wanted.has("StatusToast")) {
    out = out.replace(/<StatusToast(?=[\s>/])/g, () => {
      notes.push('<StatusToast> -> <Toast variant="pill">');
      return '<Toast variant="pill"';
    });
    out = out.replace(/<\/StatusToast>/g, "</Toast>");
  }
  for (const name of ["Modal", "PageHeading"]) {
    if (!wanted.has(name)) continue;
    out = out.replace(
      new RegExp(`<${name}(?=[\\s>/])`, "g"),
      `<${RENAME[name] ?? name}`,
    );
    out = out.replace(
      new RegExp(`</${name}>`, "g"),
      `</${RENAME[name] ?? name}>`,
    );
    notes.push(`<${name}> -> <${RENAME[name] ?? name}>`);
  }
  for (const name of ["StatusToastProps", "ModalProps", "PageHeadingProps"]) {
    if (wanted.has(name))
      out = out.replace(new RegExp(`\\b${name}\\b`, "g"), RENAME[name] ?? name);
  }
  return out;
}

/** 3. StatusDot legacy tones. */
function fixStatusDotTones(source: string, notes: string[]): string {
  return source.replace(/<StatusDot\b[^>]*>/g, (tag) =>
    tag.replace(
      /tone=(["'])(muted|destructive)\1/,
      (_m, q: string, tone: string) => {
        notes.push(`StatusDot tone="${tone}"`);
        return `tone=${q}${tone === "muted" ? "neutral" : "danger"}${q}`;
      },
    ),
  );
}

/** 4. Names that need a person. */
function addManualNames(out: string, manual: string[]): void {
  for (const [name, note] of Object.entries(MANUAL)) {
    if (
      new RegExp(`<${name}\\b`).test(out) &&
      !manual.some((m) => m.startsWith(`${name}:`))
    ) {
      manual.push(`${name}: ${note}`);
    }
  }
}

/** Which width props a template tag loses: the frame owns width (3.0). */
function widthProps(name: string, tag: string): string[] {
  if (name === "AppFrame" || name === "AppHeader") return ["width"];
  const keepWidth =
    name === "Page" &&
    /archetype\s*=\s*["'](?:centered|auth|container)["']/.test(tag);
  return keepWidth ? [] : ["layout", "size"];
}

/** 5. 3.0: the frame owns width. */
function dropWidthProps(
  source: string,
  notes: string[],
  manual: string[],
): string {
  const out = source;
  const TEMPLATES =
    /<(AppPage|Page|EntityListPage|DetailPage|ReportPage|DocsPage|MarketingPage|AppFooter|AppFrame|AppHeader)\b/g;
  let rebuilt = "";
  let last = 0;
  for (const m of out.matchAll(TEMPLATES)) {
    const start = m.index;
    if (start < last) continue;
    let depth = 0;
    let end = start;
    for (; end < out.length; end += 1) {
      const c = out[end];
      if (c === "{") depth += 1;
      else if (c === "}") depth -= 1;
      else if (c === ">" && depth === 0) break;
    }
    const tag = out.slice(start, end);
    const name = m[1] ?? "";
    const props = widthProps(name, tag);
    let next = tag;
    for (const prop of props) {
      next = next.replace(
        new RegExp(`\\s+${prop}\\s*=\\s*(?:"[^"]*"|'[^']*'|\\{[^{}]*\\})`, "g"),
        (whole) => {
          notes.push(`<${name}> drop ${whole.trim()} (the frame owns width)`);
          return "";
        },
      );
    }
    if (name === "AppFrame" && !/\sframe\s*=/.test(next)) {
      manual.push(
        'AppFrame: choose frame="tool" (960, default) or frame="data" (1200, tables and grids) for the whole app',
      );
    }
    rebuilt += out.slice(last, start) + next;
    last = end;
  }
  return rebuilt + out.slice(last);
}

/** Manual notes that depend on the finished output. */
function addTrailingManual(out: string, manual: string[]): void {
  if (
    /<AppAccountMenu\b[^>]*>(?!\s*<\/AppAccountMenu>)/.test(out) &&
    out.includes("</AppAccountMenu>")
  ) {
    manual.push(
      "AppAccountMenu: children are now menu items (DropdownMenuItem); the email moves into the menu",
    );
  }
  if (
    /\bactions\s*=\s*\{\s*<(?:Badge|StatusDot|[A-Z]\w*(?:Indicator|Status))\b/.test(
      out,
    )
  ) {
    manual.push(
      "actions: a status is not an action; move it to meta (StatusLine or Badge)",
    );
  }
  if (/<FieldError\b/.test(out)) {
    manual.push(
      'FieldError outside Field: use <Field error=...> for validation, <ActionMessage tone="error"> for an action result, nothing for a cancelled prompt (useAction)',
    );
  }
}

function transform(source: string): {
  out: string;
  notes: string[];
  manual: string[];
} {
  const notes: string[] = [];
  const manual: string[] = [];
  if (!/@shcallaway\/gui["']/.test(source))
    return { out: source, notes, manual };
  const wanted = new Set<string>();
  let out = rewriteImports(source, wanted, notes, manual);
  out = renameTags(out, wanted, notes);
  out = fixStatusDotTones(out, notes);
  addManualNames(out, manual);
  out = dropWidthProps(out, notes, manual);
  addTrailingManual(out, manual);
  return { out, notes, manual };
}

if (!existsSync(root) || !statSync(root).isDirectory()) {
  console.error(`no such directory: ${root}`);
  process.exit(2);
}
let changed = 0;
let manualCount = 0;
for (const file of walk(root)) {
  const source = readFileSync(file, "utf8");
  const { out, notes, manual } = transform(source);
  const rel = relative(root, file).split(sep).join("/");
  if (out !== source) {
    changed += 1;
    console.log(`${write ? "rewrote" : "would rewrite"} ${rel}`);
    for (const n of new Set(notes)) console.log(`    ${n}`);
    if (write) writeFileSync(file, out);
  }
  for (const m of manual) {
    manualCount += 1;
    console.log(`manual ${rel}: ${m}`);
  }
}
console.log(
  `\ngui-codemod: ${changed} file(s) ${write ? "rewritten" : "to rewrite (dry run; pass --write)"}, ${manualCount} manual item(s).`,
);
console.log(
  "Then: bump @shcallaway/gui to the new major, run lint, typecheck and build, and re-run `bunx gui-check`.",
);
process.exit(manualCount > 0 ? 1 : 0);
