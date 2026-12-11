import { defineConfig } from "tsup";

// React-free and directive-free (tokens and /html), so a Server Component can use them (a
// "use client" module only hands servers an opaque reference). Built after the
// main config in its own run: both write into dist/, and the main config's
// `clean` would race with this one if they ran in parallel.
export default defineConfig({
  entry: ["src/tokens.ts", "src/html.ts"],
  format: ["esm"],
  dts: true,
  sourcemap: true,
  clean: false,
});
