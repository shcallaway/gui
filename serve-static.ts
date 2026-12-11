// Static server for the built Storybook (tailnet node `gui`, behind a tailscale sidecar): serves
// DIST_DIR, /healthz, directory index files, no-cache HTML and long-lived hashed assets.
import { join, normalize, sep } from "node:path";

const root = join(import.meta.dir, process.env.DIST_DIR ?? "dist");
const port = Number(process.env.PORT ?? 8080);
const headers = { "x-content-type-options": "nosniff", "referrer-policy": "same-origin" };

async function readFile(path: string, cacheControl: string, status = 200) {
  const file = Bun.file(path);
  if (!(await file.exists())) return null;
  return new Response(file, { status, headers: { ...headers, "cache-control": cacheControl } });
}

Bun.serve({
  port,
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/healthz") return new Response("ok");
    if (request.method !== "GET" && request.method !== "HEAD")
      return new Response("method not allowed", { status: 405 });
    const requested = normalize(decodeURIComponent(url.pathname));
    const filePath = join(root, requested);
    if (filePath !== root && !filePath.startsWith(root + sep)) return new Response("not found", { status: 404 });
    const hashed = /\.[0-9a-f]{8,}\.[a-z0-9]+$/i.test(requested) || requested.includes("/assets/");
    const cache = hashed ? "public, max-age=31536000, immutable" : "no-cache";
    return (
      (!requested.endsWith("/") && (await readFile(filePath, cache))) ||
      (await readFile(join(filePath, "index.html"), "no-cache")) ||
      new Response("not found", { status: 404, headers })
    );
  },
});
console.log(`gui docs listening on :${port}, serving ${root}`);
