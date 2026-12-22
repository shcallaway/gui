#!/usr/bin/env bun
// Fails the build when a file named by package.json `exports` is missing from
// dist/ (a `types` file that goes missing ships a package TypeScript cannot
// resolve, and nothing else notices).
import { access, readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { isRecord, parseJson } from "./json";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = parseJson(await readFile(resolve(root, "package.json"), "utf8"));
const pkgRecord = isRecord(pkg) ? pkg : {};

const files = new Set<string>();
const collect = (value: unknown): void => {
  if (typeof value === "string") files.add(value);
  else if (isRecord(value)) Object.values(value).forEach(collect);
};
collect(pkgRecord["exports"]);
collect(pkgRecord["bin"]);

const missing: string[] = [];
for (const file of files) {
  try {
    await access(resolve(root, file));
  } catch {
    missing.push(file);
  }
}
if (missing.length > 0) {
  console.error(
    `dist is missing files named by package.json:\n  ${missing.join("\n  ")}`,
  );
  process.exit(1);
}
console.log(`dist: all ${files.size} files named by package.json exist`);

// The /html entry is advertised as dependency-free (a server may copy it as
// is), so it must not import anything, not even a shared chunk.
const html = await readFile(resolve(root, "dist/html.js"), "utf8");
const imports = [
  ...html.matchAll(/^\s*(?:import|export)\b[^\n]*\bfrom\s*["']([^"']+)["']/gm),
];
if (imports.length > 0 || /\bimport\s*\(/.test(html)) {
  console.error(
    `dist/html.js must not import anything, found: ${imports.map((m) => m[1]).join(", ") || "dynamic import"}`,
  );
  process.exit(1);
}
console.log("dist: html.js has no imports");
