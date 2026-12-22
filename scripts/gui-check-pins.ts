import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";

import { readJson, targetDir } from "./gui-check-core";
import { hit, results } from "./gui-check-rules";
import { isRecord } from "./json";

// ---------------------------------------------------------------- E6
export interface Version {
  major: number;
  minor: number;
  patch: number;
  text: string;
}

export const parseVersion = (range: string | undefined): Version | null => {
  const m = /(\d+)\.(\d+)\.(\d+)/.exec(range ?? "");
  return m
    ? {
        major: Number(m[1]),
        minor: Number(m[2]),
        patch: Number(m[3]),
        text: m[0],
      }
    : null;
};

function githubToken(): string | null {
  for (const key of ["GITHUB_TOKEN", "GH_TOKEN"]) {
    const value = process.env[key];
    if (value !== undefined && value !== "") return value;
  }
  return null;
}

// The newest GitHub Release (prereleases included) of shcallaway/gui. The repo is
// public, so no token is required; one is sent only to lift the rate limit.
export async function latestPublished(): Promise<Version | null> {
  const token = githubToken();
  try {
    const res = await fetch(
      "https://api.github.com/repos/shcallaway/gui/releases?per_page=1",
      {
        headers: {
          accept: "application/vnd.github+json",
          ...(token === null ? {} : { authorization: `Bearer ${token}` }),
        },
      },
    );
    if (!res.ok) return null;
    const body: unknown = await res.json();
    const first: unknown = Array.isArray(body) ? body[0] : undefined;
    const tag = isRecord(first) ? first["tag_name"] : undefined;
    return parseVersion(typeof tag === "string" ? tag : undefined);
  } catch {
    return null;
  }
}

// A pin is stale when it is a major behind, or (0.x, where a caret never
// crosses a minor) more than one minor behind. On 1.x a caret floats minors.
export function staleness(
  pin: Version,
  latest: Version,
  range: string,
): string | null {
  if (latest.major > pin.major) return "major behind";
  if (latest.major === 0 || !/^[\^~]/.test(range.trim())) {
    return latest.minor - pin.minor > 1
      ? `${latest.minor - pin.minor} minors behind`
      : null;
  }
  return null;
}

interface Pin {
  file: string;
  field: string;
  range: string;
  pin: Version | null;
}

const PIN_FIELDS = [
  "dependencies",
  "devDependencies",
  "peerDependencies",
  "optionalDependencies",
];

function findPins(files: readonly string[]): Pin[] {
  const pins: Pin[] = [];
  for (const file of files) {
    let pkg: unknown;
    try {
      pkg = readJson(file);
    } catch {
      continue;
    }
    if (!isRecord(pkg)) continue;
    for (const field of PIN_FIELDS) {
      const deps = pkg[field];
      const range = isRecord(deps) ? deps["@shcallaway/gui"] : undefined;
      if (typeof range === "string" && range !== "")
        pins.push({ file, field, range, pin: parseVersion(range) });
    }
  }
  return pins;
}

function walkPackageJson(
  dir: string,
  ignore: readonly string[],
  out: string[] = [],
): string[] {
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

export async function ruleVersionPin(ignore: readonly string[]): Promise<void> {
  const r = results.get("E6");
  if (r === undefined) return;
  const pins = findPins(walkPackageJson(targetDir, ignore));
  if (pins.length === 0) {
    r.notes.push("no package.json in this repo depends on @shcallaway/gui");
    return;
  }
  const latest = await latestPublished();
  if (latest === null) {
    r.notes.push(
      "latest released version unknown (GitHub Releases not reachable); E6 not counted",
    );
    r.unknown = true;
    return;
  }
  r.notes.push(`latest released: ${latest.text}`);
  for (const { file, range, pin } of pins) {
    const rel = relative(targetDir, file);
    if (pin === null) continue;
    const why = staleness(pin, latest, range);
    r.notes.push(`${rel}: ${range}${why === null ? "" : ` (${why})`}`);
    if (why !== null)
      hit("E6", "stale gui pin", rel, `${range} -> ${latest.text}`);
  }
}

export function gh(args: readonly string[]): string {
  return execFileSync("gh", args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    maxBuffer: 1 << 26,
  });
}
