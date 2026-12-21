import { defineConfig } from "tsup";

// gui-check ships as one zero-dependency file (dist/check.mjs): the rules live
// in several modules under scripts/, bundled here so a consumer runs a single
// file. Built after the main config because that one cleans dist/.
export default defineConfig({
  entry: { check: "scripts/gui-check.mjs" },
  format: ["esm"],
  platform: "node",
  target: "node20",
  outExtension: () => ({ js: ".mjs" }),
  clean: false,
  dts: false,
  sourcemap: false,
  splitting: false,
});
