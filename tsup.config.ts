import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts", "src/icons.ts"],
  format: ["esm"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom", "lucide-react"],
  // The whole bundle is marked as a client boundary so Radix-based
  // components work in Next.js App Router without per-file directives.
  banner: { js: '"use client";' },
});
