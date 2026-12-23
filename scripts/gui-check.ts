#!/usr/bin/env node
// gui-check: the enforcement kit for @shcallaway/gui and every app that uses it.
// One zero-dependency file, shipped in the package (`gui-check` bin), so no
// consumer keeps its own copy of a rule. Report-only by default: it prints
// counts and never fails. `--ratchet` fails on any count above zero (E6 and
// advisory rules aside) and on any baseline entry above zero: there are no
// exceptions to record (.gui-check-baseline.json stays all zeros).
//
//   gui-check [dir]                    run every rule, print counts (exit 0)
//   gui-check --write-baseline         record the counts as the baseline
//   gui-check --ratchet                exit 1 if any count is above the baseline
//   gui-check --rules E1,E3            only these rules
//   gui-check --json                   machine-readable output
//   gui-check --top 10                 files listed per rule (default 5)
//   gui-check fleet [--owner OWNER | --config FILE]   E6 across GitHub repositories (needs gh)
//
// Rules (ids follow the design-system plan, section "Enforcement"):
//   E1 literals    raw colour / size / motion values outside the token files
//   E2 duplicates  deprecated gui imports, local copies of gui components,
//                  vendored gui renderers, deep imports into the package
//   E3 theme       `dark:` utilities, redeclared gui tokens, color-scheme
//   E4 surface     (gui only) exports without a story, stories off the layer order
//   E5 legibility  text below 11px
//   E6 pin         the repo's gui pin versus the latest published version
//   E7 archetype   route files without a page template
//   E19 app CSS    any stylesheet, <style> tag or CSS-in-JS an app owns
//   A1 agents      agent instruction files (CLAUDE.md, AGENTS.md, RULES.md, ...) are banned
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { basename, extname, join, relative, resolve, sep } from "node:path";

import {
  ruleBaseStyles,
  ruleFieldError,
  ruleHandBuiltQueue,
  ruleRootScroll,
  ruleNoAppCss,
  ruleNoAppStyling,
  ruleStatusInActions,
  ruleSurface,
  ruleWarningWithoutFix,
  ruleWidthProps,
} from "./gui-check-contracts";
import {
  BASELINE_FILE,
  CONFIG_FILE,
  command,
  flag,
  kitVersion,
  option,
  readJson,
  targetDir,
} from "./gui-check-core";
import {
  gh,
  latestPublished,
  parseVersion,
  ruleVersionPin,
  staleness,
} from "./gui-check-pins";
import {
  guiSurface,
  hit,
  isAgentFile,
  results,
  rule,
  ruleArchetype,
  ruleDuplicates,
  ruleLegibility,
  ruleLiterals,
  rulePageAlignment,
  ruleTheme,
  stripComments,
  total,
  walk,
} from "./gui-check-rules";
import { asArray, isRecord, parseJson, recordField, stringList } from "./json";

// ---------------------------------------------------------------- fleet
function fleetScopes(): string[] {
  const configPath = option("config", join(targetDir, CONFIG_FILE));
  const config =
    existsSync(configPath) || flag("config")
      ? recordField(readJson(configPath), "fleet")
      : undefined;
  const owner = option("owner");
  const repositories = config?.["repositories"];
  if ((owner !== undefined && owner !== "") || repositories === undefined) {
    const login = owner ?? gh(["api", "user", "--jq", ".login"]).trim();
    if (!/^[\w-]+$/.test(login))
      throw new Error("Expected a GitHub user or organization for --owner");
    return [`user:${login}`];
  }
  const listed = asArray(repositories);
  const names = stringList(repositories);
  if (
    listed === undefined ||
    listed.length === 0 ||
    names.length !== listed.length ||
    names.some((repo) => !/^[\w-]+\/[\w.-]+$/.test(repo))
  ) {
    throw new Error(
      'fleet.repositories must list GitHub repositories as "owner/repo"',
    );
  }
  return [...new Set(names)].map((repo) => `repo:${repo}`);
}

interface CodeSearchItem {
  repo: string;
  path: string;
}

function searchPins(scope: string): CodeSearchItem[] {
  const body = parseJson(
    gh([
      "api",
      "-X",
      "GET",
      "search/code",
      "-f",
      `q="@shcallaway/gui" ${scope} filename:package.json`,
      "-f",
      "per_page=100",
    ]),
  );
  const items = asArray(isRecord(body) ? body["items"] : undefined) ?? [];
  const found: CodeSearchItem[] = [];
  for (const item of items) {
    if (!isRecord(item)) continue;
    const repository = recordField(item, "repository");
    const repo = repository?.["full_name"];
    const path = item["path"];
    if (typeof repo === "string" && typeof path === "string")
      found.push({ repo, path });
  }
  return found;
}

function fileContent(repo: string, path: string): unknown {
  const body = parseJson(gh(["api", `repos/${repo}/contents/${path}`]));
  const content = isRecord(body) ? body["content"] : undefined;
  if (typeof content !== "string") return undefined;
  return parseJson(Buffer.from(content, "base64").toString("utf8"));
}

interface FleetRow {
  repo: string;
  path: string;
  range: string;
  why: string | null;
}

async function runFleet(): Promise<void> {
  const latest = await latestPublished();
  if (latest === null) {
    console.error(
      "latest published version unknown: set GH_PACKAGES_TOKEN or run gh auth login",
    );
    process.exit(2);
  }
  const found = fleetScopes().flatMap(searchPins);
  const rows: FleetRow[] = [];
  for (const item of found) {
    const pkg = fileContent(item.repo, item.path);
    for (const field of [
      "dependencies",
      "devDependencies",
      "peerDependencies",
    ]) {
      const deps = recordField(pkg, field);
      const pinned = deps?.["@shcallaway/gui"];
      if (typeof pinned !== "string" || pinned === "") continue;
      const pin = parseVersion(pinned);
      rows.push({
        repo: item.repo,
        path: item.path,
        range: pinned,
        why: pin === null ? null : staleness(pin, latest, pinned),
      });
    }
  }
  rows.sort((a, b) => a.repo.localeCompare(b.repo));
  console.log(
    `latest published: ${latest.text}; ${rows.length} pins (code search can miss repos)`,
  );
  for (const r of rows)
    console.log(
      `  ${r.why === null ? "ok   " : "STALE"} ${r.repo}/${r.path}  ${r.range}${r.why === null ? "" : `  ${r.why}`}`,
    );
  console.log(
    `E6: ${rows.filter((r) => r.why !== null).length} stale of ${rows.length}`,
  );
}

// ---------------------------------------------------------------- report
// Reported for review, never failing --ratchet (measured false positives).
const ADVISORY = new Set(["E16"]);
const RULES: Record<string, string> = {
  E1: "raw colour, size and motion literals outside the tokens",
  E2: "deprecated imports, local duplicates and vendored copies of gui",
  E3: "dark: utilities, redeclared gui tokens, color-scheme",
  E4: "gui surface: exports without a story, stories off the layer order",
  E5: "text below 11px",
  E6: "gui pin behind the latest published version",
  E7: "route files without a page template",
  E9: "overrides of the document scroll contract",
  E10: "missing GUI base stylesheet",
  E11: "page roots with centered width caps",
  E12: "page width props (pages have one fixed width)",
  E13: "status passed as an action",
  E14: "FieldError used outside Field",
  E18: "className or style on a gui component (apps do not style gui)",
  E19: "app-owned CSS (apps ship no stylesheet of their own)",
  E16: "warning alerts that name no fix (advisory)",
  E17: "hand-built bulk selection instead of DecisionQueue",
  A1: "agent instruction files are banned; enforce the rule in lint/types/tests instead",
};
// Rules that only make sense in a consumer repo, so the gui repo itself skips them.
const CONSUMER_ONLY = new Set([
  "E6",
  "E7",
  "E2",
  "E8",
  "E9",
  "E10",
  "E11",
  "E12",
  "E13",
  "E14",
  "E18",
  "E19",
  "E16",
  "E17",
]);

interface Project {
  ignore: string[];
  selfMode: boolean;
  /** The root package.json as text, for the "mentions gui" check. */
  rootPkgText: string;
}

function loadProject(): Project {
  const config: unknown = existsSync(join(targetDir, CONFIG_FILE))
    ? readJson(join(targetDir, CONFIG_FILE))
    : {};
  const ignore = stringList(
    isRecord(config) ? config["ignore"] : undefined,
  ).map((p) => p.replace(/\/$/, ""));
  const rootPkg: unknown = existsSync(join(targetDir, "package.json"))
    ? readJson(join(targetDir, "package.json"))
    : {};
  return {
    ignore,
    selfMode: isRecord(rootPkg) && rootPkg["name"] === "@shcallaway/gui",
    rootPkgText: JSON.stringify(rootPkg),
  };
}

function ruleFilter(selfMode: boolean): (id: string) => boolean {
  const rulesOption = option("rules", "");
  const wanted = new Set(
    (rulesOption === "" ? Object.keys(RULES).join(",") : rulesOption)
      .split(",")
      .map((s) => s.trim().toUpperCase()),
  );
  return (id) =>
    wanted.has(id) &&
    (id !== "E4" || selfMode) &&
    (!CONSUMER_ONLY.has(id) || !selfMode);
}

function ruleTitle(id: string): string {
  return RULES[id] ?? id;
}

function scanFiles(root: string, ignore: readonly string[], selfMode: boolean) {
  const selfSkip = selfMode
    ? ["foundations", "styles"]
        .map((d) => join(root, d))
        .concat(
          join(root, "tokens.ts"),
          join(root, "html/theme-css.generated.ts"),
        )
    : [];
  return walk(root, ignore).filter(
    (f) => !selfSkip.some((s) => f === s || f.startsWith(s + sep)),
  );
}

function runRules(
  files: readonly string[],
  on: (id: string) => boolean,
  project: Project,
): void {
  const { selfMode, rootPkgText } = project;
  const surface = selfMode ? null : guiSurface();
  if (on("E2") && !selfMode && surface === null) {
    results
      .get("E2")
      ?.notes.push(
        "gui dist/index.d.ts not found next to this script; E2 skipped",
      );
  }
  const sources: [string, string][] = [];
  for (const path of files) {
    const ext = extname(path);
    const rel = relative(targetDir, path).split(sep).join("/");
    const raw = readFileSync(path, "utf8");
    const text = stripComments(raw, ext);
    if (on("E8") || on("E10")) sources.push([rel, text]);
    if (on("E11")) rulePageAlignment(rel, text, ext);
    if (on("E12")) ruleWidthProps(rel, text, ext);
    if (on("E13")) ruleStatusInActions(rel, text, ext);
    if (on("E14")) ruleFieldError(rel, text, ext);
    if (on("E18")) ruleNoAppStyling(rel, text, ext);
    if (on("E16")) ruleWarningWithoutFix(rel, text, ext);
    if (on("E17")) ruleHandBuiltQueue(rel, text, ext);
    if (on("E9")) ruleRootScroll(rel, text, ext);
    if (on("E1")) ruleLiterals(rel, text, ext);
    if (on("E3")) ruleTheme({ file: rel, text, ext, surface, selfMode });
    if (on("E5")) ruleLegibility(rel, text, ext);
    if (on("E2") && surface !== null)
      ruleDuplicates({ file: rel, raw, text, ext, surface });
    if (
      on("E7") &&
      !selfMode &&
      (raw + rootPkgText).includes("@shcallaway/gui")
    )
      ruleArchetype(rel, rel, text, ext);
  }
  if (on("E10")) ruleBaseStyles(sources);
}

function countResults(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const r of results.values()) {
    if (r.unknown === true) continue;
    counts[r.id] = total(r);
    for (const [kind, n] of Object.entries(r.kinds))
      counts[`${r.id}/${kind}`] = n;
  }
  return counts;
}

function printReport(fileCount: number, selfMode: boolean): void {
  const top = Number(option("top", "5"));
  console.log(
    `gui-check ${kitVersion}  ${basename(targetDir)}${selfMode ? " (gui)" : ""}  ${fileCount} files scanned  (report-only${flag("ratchet") ? ", ratchet" : ""})`,
  );
  for (const r of results.values()) {
    console.log(
      `\n${r.id}  ${r.title}: ${r.unknown === true ? "n/a" : total(r)}`,
    );
    for (const [kind, n] of Object.entries(r.kinds).toSorted(
      (a, b) => b[1] - a[1],
    )) {
      const sample = [...(r.samples[kind] ?? [])].slice(0, 4).join(", ");
      console.log(
        `    ${String(n).padStart(5)}  ${kind}${sample !== "" && r.id !== "E1" ? `  (${sample})` : ""}`,
      );
    }
    const worst = Object.entries(r.files)
      .toSorted((a, b) => b[1] - a[1])
      .slice(0, top);
    if (worst.length > 0 && r.id !== "E6")
      console.log(
        `    top files: ${worst.map(([f, n]) => `${f} ${n}`).join(", ")}`,
      );
    for (const note of r.notes) console.log(`    note: ${note}`);
  }
}

function numberRecord(value: unknown): Record<string, number> {
  const out: Record<string, number> = {};
  if (!isRecord(value)) return out;
  for (const [key, n] of Object.entries(value))
    if (typeof n === "number") out[key] = n;
  return out;
}

function compareBaseline(
  baselinePath: string,
  counts: Record<string, number>,
  strict: boolean,
): void {
  const base = numberRecord(recordField(readJson(baselinePath), "counts"));
  // E6 depends on what was published last, not on this repo's code, so it is
  // reported but never gates --ratchet. Advisory rules (E16) are judgment
  // calls with known false positives: reported, never gating.
  const grew = Object.entries(counts)
    .filter(
      ([key, n]) =>
        !key.startsWith("E6") &&
        !ADVISORY.has(key.split("/")[0] ?? key) &&
        n > (strict ? 0 : (base[key] ?? 0)),
    )
    .map(
      ([key, n]) =>
        `${key}: ${n}${strict ? " (no exceptions are allowed)" : ""}`,
    );
  // A baseline may no longer carry exceptions: every recorded count must be 0.
  const excepted = Object.entries(base).filter(
    ([key, n]) =>
      !key.startsWith("E6") && !ADVISORY.has(key.split("/")[0] ?? key) && n > 0,
  );
  for (const [key, n] of strict ? excepted : [])
    grew.push(`${key}: baseline records ${n}; baselines must be empty`);
  const shrank = Object.entries(base).filter(
    ([key, n]) => (counts[key] ?? 0) < n,
  ).length;
  if (!flag("json")) {
    console.log(
      `\nbaseline ${relative(process.cwd(), baselinePath)}: ${grew.length > 0 ? `${grew.length} above` : "none above"}${shrank > 0 ? `, ${shrank} improved (run --write-baseline to lock it in)` : ""}`,
    );
    for (const line of grew) console.log(`    above baseline  ${line}`);
  }
  if (flag("ratchet") && grew.length > 0) {
    console.error(
      `\ngui-check --ratchet: ${grew.length} count(s) grew above the baseline`,
    );
    process.exit(1);
  }
}

function writeBaseline(
  baselinePath: string,
  counts: Record<string, number>,
): void {
  if (option("rules", "") !== "") {
    console.error(
      "\ngui-check: --write-baseline records every rule; drop --rules",
    );
    process.exit(2);
  }
  writeFileSync(
    baselinePath,
    `${JSON.stringify({ guiCheck: kitVersion, counts }, null, 2)}\n`,
  );
  console.log(`\nbaseline written: ${relative(process.cwd(), baselinePath)}`);
}

async function runReport(): Promise<void> {
  if (!existsSync(targetDir)) {
    console.error(`no such directory: ${targetDir}`);
    process.exit(2);
  }
  const project = loadProject();
  const { ignore, selfMode } = project;
  const on = ruleFilter(selfMode);
  for (const id of Object.keys(RULES)) if (on(id)) rule(id, ruleTitle(id));

  const scanRoot = selfMode ? join(targetDir, "src") : targetDir;
  const files = scanFiles(scanRoot, ignore, selfMode);
  runRules(files, on, project);
  if (on("E4")) {
    if (!results.has("E4")) rule("E4", ruleTitle("E4"));
    ruleSurface(targetDir);
  }
  if (on("E19") && !selfMode) ruleNoAppCss(ignore);
  if (on("E6")) await ruleVersionPin(ignore);
  if (on("A1") && !selfMode) {
    for (const file of walk(targetDir, [], [], isAgentFile))
      hit(
        "A1",
        "agent instruction files are banned; enforce the rule in lint/types/tests instead",
        relative(targetDir, file),
        "banned",
      );
  } else results.delete("A1");

  const counts = countResults();
  const baselinePath = resolve(targetDir, option("baseline", BASELINE_FILE));

  if (flag("json")) {
    console.log(
      JSON.stringify(
        { gui_check: kitVersion, dir: targetDir, counts },
        null,
        2,
      ),
    );
  } else {
    printReport(files.length, selfMode);
  }

  if (flag("write-baseline")) {
    writeBaseline(baselinePath, counts);
  } else if (existsSync(baselinePath)) {
    compareBaseline(baselinePath, counts, !selfMode);
  } else if (flag("ratchet")) {
    console.error(
      `\ngui-check --ratchet: no baseline at ${baselinePath}; create one with --write-baseline`,
    );
    process.exit(2);
  } else if (!flag("json")) {
    console.log(
      `\nno baseline yet: run gui-check --write-baseline and commit ${BASELINE_FILE}`,
    );
  }
}

if (command === "fleet") await runFleet();
else await runReport();
