import { defineConfig } from "tsup";

// The CLIs ship as zero-dependency files (dist/check.mjs, check-layout.mjs,
// codemod.mjs): gui-check's rules live in several modules under scripts/,
// bundled here so a consumer runs a single file. Built after the main config because that one cleans dist/.
export default defineConfig({
  entry: {
    check: "scripts/gui-check.ts",
    "check-layout": "scripts/check-layout.ts",
    codemod: "scripts/codemod.ts",
  },
  format: ["esm"],
  platform: "node",
  target: "node20",
  outExtension: () => ({ js: ".mjs" }),
  clean: false,
  dts: false,
  sourcemap: false,
  splitting: false,
});
