import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const self = dirname(fileURLToPath(import.meta.url));
// scripts/ in the repo, dist/ in the published package: the package root is one up.
export const pkgRoot = resolve(self, "..");
export const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
export const kitVersion = readJson(join(pkgRoot, "package.json")).version;

export const BASELINE_FILE = ".gui-check-baseline.json";
export const CONFIG_FILE = ".gui-check.json";
export const MARK_START = "<!-- gui:agents:start";
export const MARK_END = "<!-- gui:agents:end -->";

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
export const isGenerated = (/** @type {string} */ name) =>
  /\.(?:min|generated)\./.test(name) ||
  name.endsWith(".d.ts") ||
  name === "gui.css";

// ---------------------------------------------------------------- args
const argv = process.argv.slice(2);
export const command = ["agents", "fleet"].includes(argv[0])
  ? argv.shift()
  : "report";
export const flag = (name) => argv.includes(`--${name}`);
export const option = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : fallback;
};
const optionValues = new Set([
  "--rules",
  "--top",
  "--baseline",
  "--config",
  "--owner",
]);
const positional = argv.find(
  (a, i) => !a.startsWith("--") && !optionValues.has(argv[i - 1]),
);
export const targetDir = resolve(positional ?? ".");
