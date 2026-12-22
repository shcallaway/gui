import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { parseJson, stringField } from "./json";

const self = dirname(fileURLToPath(import.meta.url));
// scripts/ in the repo, dist/ in the published package: the package root is one up.
export const pkgRoot = resolve(self, "..");
export const readJson = (path: string): unknown =>
  parseJson(readFileSync(path, "utf8"));
export const kitVersion =
  stringField(readJson(join(pkgRoot, "package.json")), "version") ?? "0.0.0";

export const BASELINE_FILE = ".gui-check-baseline.json";
export const CONFIG_FILE = ".gui-check.json";

export const SKIP_DIRS = new Set([
  ".git",
  ".next",
  ".turbo",
  ".vercel",
  ".wrangler",
  ".worktrees",
  ".cache",
  ".storybook",
  "node_modules",
  "dist",
  "build",
  "out",
  "coverage",
  "storybook-static",
  "public",
  "vendor",
  "visual-report",
  "baselines",
]);
// .mdx is prose (this kit documents the very classes it forbids), so it is not scanned.
export const SOURCE_EXT = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".css",
  ".html",
]);
export const CODE_EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);
export const isGenerated = (name: string): boolean =>
  /\.(?:min|generated)\./.test(name) ||
  name.endsWith(".d.ts") ||
  name === "gui.css";

// ---------------------------------------------------------------- args
export type Command = "fleet" | "report";

const argv = process.argv.slice(2);
const first = argv[0];
export const command: Command = first === "fleet" ? first : "report";
if (command !== "report") argv.shift();

export const flag = (name: string): boolean => argv.includes(`--${name}`);

export function option(name: string): string | undefined;
export function option(name: string, fallback: string): string;
export function option(name: string, fallback?: string): string | undefined {
  const i = argv.indexOf(`--${name}`);
  const value = argv[i + 1];
  return i >= 0 && value !== undefined && value !== "" ? value : fallback;
}
const optionValues = new Set([
  "--rules",
  "--top",
  "--baseline",
  "--config",
  "--owner",
]);
const positional = argv.find((a, i) => {
  const previous = argv[i - 1];
  return (
    !a.startsWith("--") &&
    !(previous !== undefined && optionValues.has(previous))
  );
});
export const targetDir = resolve(positional ?? ".");
