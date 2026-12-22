import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";

import { readJson, targetDir } from "./gui-check-core.mjs";
import { hit, results } from "./gui-check-rules.mjs";

// ---------------------------------------------------------------- E6
export const parseVersion = (range) => {
  const m = /(\d+)\.(\d+)\.(\d+)/.exec(String(range));
  return m
    ? {
        major: Number(m[1]),
        minor: Number(m[2]),
        patch: Number(m[3]),
        text: m[0],
      }
    : null;
};

function githubToken() {
  for (const key of ["GITHUB_TOKEN", "GH_TOKEN"]) {
    if (process.env[key]) return process.env[key];
  }
  return null;
}

// The newest GitHub Release (prereleases included) of shcallaway/gui. The repo is
// public, so no token is required; one is sent only to lift the rate limit.
export async function latestPublished() {
  const token = githubToken();
  try {
    const res = await fetch(
      "https://api.github.com/repos/shcallaway/gui/releases?per_page=1",
      {
        headers: {
          accept: "application/vnd.github+json",
          ...(token ? { authorization: `Bearer ${token}` } : {}),
        },
      },
    );
    if (!res.ok) return null;
    return parseVersion((await res.json())[0]?.tag_name);
  } catch {
    return null;
  }
}

// A pin is stale when it is a major behind, or (0.x, where a caret never
// crosses a minor) more than one minor behind. On 1.x a caret floats minors.
export function staleness(pin, latest, range) {
  if (latest.major > pin.major) return "major behind";
  if (latest.major === 0 || !/^[\^~]/.test(range.trim())) {
    return latest.minor - pin.minor > 1
      ? `${latest.minor - pin.minor} minors behind`
      : null;
  }
  return null;
}

function findPins(files) {
  const pins = [];
  for (const file of files) {
    let pkg;
    try {
      pkg = readJson(file);
    } catch {
      continue;
    }
    for (const field of [
      "dependencies",
      "devDependencies",
      "peerDependencies",
      "optionalDependencies",
    ]) {
      const range = pkg[field]?.["@shcallaway/gui"];
      if (range) pins.push({ file, field, range, pin: parseVersion(range) });
    }
  }
  return pins;
}

function walkPackageJson(dir, ignore, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    const rel = relative(targetDir, p).split(sep).join("/");
    if (ignore.some((x) => rel === x || rel.startsWith(`${x}/`))) continue;
    if (entry.isDirectory()) {
      if (
        ![
          ".git",
          "node_modules",
          ".worktrees",
          "dist",
          "build",
          ".next",
        ].includes(entry.name)
      )
        walkPackageJson(p, ignore, out);
    } else if (entry.name === "package.json") out.push(p);
  }
  return out;
}

export async function ruleVersionPin(ignore) {
  const r = results.get("E6");
  const pins = findPins(walkPackageJson(targetDir, ignore));
  if (!pins.length) {
    r.notes.push("no package.json in this repo depends on @shcallaway/gui");
    return;
  }
  const latest = await latestPublished();
  if (!latest) {
    r.notes.push(
      "latest released version unknown (GitHub Releases not reachable); E6 not counted",
    );
    r.unknown = true;
    return;
  }
  r.notes.push(`latest released: ${latest.text}`);
  for (const { file, range, pin } of pins) {
    const rel = relative(targetDir, file);
    if (!pin) continue;
    const why = staleness(pin, latest, range);
    r.notes.push(`${rel}: ${range}${why ? ` (${why})` : ""}`);
    if (why) hit("E6", "stale gui pin", rel, `${range} -> ${latest.text}`);
  }
}

export function gh(args) {
  return execFileSync("gh", args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    maxBuffer: 1 << 26,
  });
}
