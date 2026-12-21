#!/usr/bin/env node
// gui-check: the enforcement kit for @shcallaway/gui and every app that uses it.
// One zero-dependency file, shipped in the package (`gui-check` bin), so no
// consumer keeps its own copy of a rule. Report-only by default: it prints
// counts and never fails. `--ratchet` fails only when a count grew above the
// repo's committed baseline (.gui-check-baseline.json).
//
//   gui-check [dir]                    run every rule, print counts (exit 0)
//   gui-check --write-baseline         record the counts as the baseline
//   gui-check --ratchet                exit 1 if any count is above the baseline
//   gui-check --rules E1,E3            only these rules
//   gui-check --json                   machine-readable output
//   gui-check --top 10                 files listed per rule (default 5)
//   gui-check agents [--install]       check / install the agent instructions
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
//   A1 agents      AGENTS.md missing or older than the shipped template
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { basename, extname, join, relative, resolve, sep } from "node:path";

import {
  ruleBaseStyles,
  ruleFieldError,
  ruleHandBuiltQueue,
  ruleRootScroll,
  ruleRowDensity,
  ruleStatusInActions,
  ruleSurface,
  ruleWarningWithoutFix,
  ruleWidthProps,
} from "./gui-check-contracts.mjs";
import {
  BASELINE_FILE,
  CONFIG_FILE,
  MARK_END,
  MARK_START,
  command,
  flag,
  kitVersion,
  option,
  pkgRoot,
  readJson,
  targetDir,
} from "./gui-check-core.mjs";
import {
  gh,
  latestPublished,
  parseVersion,
  ruleVersionPin,
  staleness,
} from "./gui-check-pins.mjs";
import {
  guiSurface,
  hit,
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
} from "./gui-check-rules.mjs";

// ---------------------------------------------------------------- A1 / agents
function templateBody() {
  const file = join(pkgRoot, "dist/consumer-agents.md");
  const alt = join(pkgRoot, "docs/consumer-agents.md");
  const path = existsSync(file) ? file : alt;
  if (!existsSync(path)) throw new Error(`agent template not found (${file})`);
  return readFileSync(path, "utf8").trim();
}
const agentsBlock = () =>
  `${MARK_START} gui-check ${kitVersion}; managed block, update with: bunx gui-check agents --install -->\n${templateBody()}\n${MARK_END}`;
const blockRe = new RegExp(`${MARK_START}[^\\n]*\\n([\\s\\S]*?)\\n${MARK_END}`);

function agentsStatus(dir) {
  const file = join(dir, "AGENTS.md");
  if (!existsSync(file)) return { file, state: "missing" };
  const text = readFileSync(file, "utf8");
  const m = text.match(blockRe);
  if (!m) return { file, state: "missing" };
  return {
    file,
    state: m[1].trim() === templateBody() ? "current" : "outdated",
    text,
  };
}

function displayPath(file) {
  const rel = relative(process.cwd(), file);
  return rel === "" ? "AGENTS.md" : rel;
}

function runAgents() {
  const status = agentsStatus(targetDir);
  if (flag("install")) {
    const block = agentsBlock();
    let next;
    if (status.state === "missing" && !existsSync(status.file))
      next = `# Agent instructions\n\n${block}\n`;
    else if (status.state === "missing")
      next = `${readFileSync(status.file, "utf8").trimEnd()}\n\n${block}\n`;
    else next = status.text.replace(blockRe, () => block);
    writeFileSync(status.file, next);
    console.log(
      `${displayPath(status.file)}: ${status.state === "current" ? "already current" : "gui block written"} (gui-check ${kitVersion})`,
    );
    return;
  }
  console.log(
    `AGENTS.md gui block: ${status.state} (template from gui-check ${kitVersion})`,
  );
  if (status.state !== "current")
    console.log("  install it with: bunx gui-check agents --install");
  if (flag("ratchet") && status.state !== "current") process.exit(1);
}

// ---------------------------------------------------------------- fleet
export // oxlint-disable-next-line eslint/complexity -- sequential gh calls with per-step fallbacks; kept inline so the flow reads top to bottom
async function runFleet() {
  const latest = await latestPublished();
  if (!latest) {
    console.error(
      "latest published version unknown: set GH_PACKAGES_TOKEN or run gh auth login",
    );
    process.exit(2);
  }
  const configPath = option("config", join(targetDir, CONFIG_FILE));
  const config =
    existsSync(configPath) || flag("config")
      ? readJson(configPath).fleet
      : undefined;
  const owner = option("owner");
  const repositories = config?.repositories;
  let scopes;
  if (owner || !repositories) {
    const login = owner ?? gh(["api", "user", "--jq", ".login"]).trim();
    if (!/^[\w-]+$/.test(login))
      throw new Error("Expected a GitHub user or organization for --owner");
    scopes = [`user:${login}`];
  } else {
    if (
      !Array.isArray(repositories) ||
      repositories.length === 0 ||
      repositories.some(
        (repo) => typeof repo !== "string" || !/^[\w-]+\/[\w.-]+$/.test(repo),
      )
    ) {
      throw new Error(
        'fleet.repositories must list GitHub repositories as "owner/repo"',
      );
    }
    scopes = [...new Set(repositories)].map((repo) => `repo:${repo}`);
  }
  const found = scopes.flatMap(
    (scope) =>
      JSON.parse(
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
      ).items,
  );
  const rows = [];
  for (const item of found) {
    const repo = item.repository.full_name;
    const body = JSON.parse(gh(["api", `repos/${repo}/contents/${item.path}`]));
    const pkg = JSON.parse(
      Buffer.from(body.content, "base64").toString("utf8"),
    );
    for (const field of [
      "dependencies",
      "devDependencies",
      "peerDependencies",
    ]) {
      const range = pkg[field]?.["@shcallaway/gui"];
      if (!range) continue;
      const pin = parseVersion(range);
      rows.push({
        repo,
        path: item.path,
        range,
        why: pin ? staleness(pin, latest, range) : null,
      });
    }
  }
  rows.sort((a, b) => a.repo.localeCompare(b.repo));
  console.log(
    `latest published: ${latest.text}; ${rows.length} pins (code search can miss repos)`,
  );
  for (const r of rows)
    console.log(
      `  ${r.why ? "STALE" : "ok   "} ${r.repo}/${r.path}  ${r.range}${r.why ? `  ${r.why}` : ""}`,
    );
  console.log(
    `E6: ${rows.filter((r) => r.why).length} stale of ${rows.length}`,
  );
}

// ---------------------------------------------------------------- report
// Reported for review, never failing --ratchet (measured false positives).
const ADVISORY = new Set(["E16"]);
const RULES = {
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
  E15: "list rows with more than two lines",
  E16: "warning alerts that name no fix (advisory)",
  E17: "hand-built bulk selection instead of DecisionQueue",
  A1: "agent instructions missing or outdated",
};

// oxlint-disable-next-line eslint/complexity, eslint/max-lines-per-function -- the report printer is one linear sequence of output sections
async function runReport() {
  if (!existsSync(targetDir)) {
    console.error(`no such directory: ${targetDir}`);
    process.exit(2);
  }
  const config = existsSync(join(targetDir, CONFIG_FILE))
    ? readJson(join(targetDir, CONFIG_FILE))
    : {};
  const ignore = (config.ignore ?? []).map((p) => p.replace(/\/$/, ""));
  const rootPkg = existsSync(join(targetDir, "package.json"))
    ? readJson(join(targetDir, "package.json"))
    : {};
  const selfMode = rootPkg.name === "@shcallaway/gui";
  const rulesOption = option("rules", "");
  const wanted = new Set(
    (rulesOption === "" ? Object.keys(RULES).join(",") : rulesOption)
      .split(",")
      .map((s) => s.trim().toUpperCase()),
  );
  const on = (id) =>
    wanted.has(id) &&
    (!["E4"].includes(id) || selfMode) &&
    (![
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
      "E15",
      "E16",
      "E17",
    ].includes(id) ||
      !selfMode);
  for (const id of Object.keys(RULES)) if (on(id)) rule(id, RULES[id]);

  const surface = selfMode ? null : guiSurface();
  if (on("E2") && !selfMode && !surface) {
    rule("E2").notes.push(
      "gui dist/index.d.ts not found next to this script; E2 skipped",
    );
  }
  const scanRoot = selfMode ? join(targetDir, "src") : targetDir;
  const selfSkip = selfMode
    ? ["foundations", "styles"]
        .map((d) => join(scanRoot, d))
        .concat(
          join(scanRoot, "tokens.ts"),
          join(scanRoot, "html/theme-css.generated.ts"),
        )
    : [];
  const files = walk(scanRoot, ignore).filter(
    (f) => !selfSkip.some((s) => f === s || f.startsWith(s + sep)),
  );

  const sources = [];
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
    if (on("E15")) ruleRowDensity(rel, text, ext);
    if (on("E16")) ruleWarningWithoutFix(rel, text, ext);
    if (on("E17")) ruleHandBuiltQueue(rel, text, ext);
    if (on("E9")) ruleRootScroll(rel, text, ext);
    if (on("E1")) ruleLiterals(rel, text, ext);
    if (on("E3")) ruleTheme({ file: rel, text, ext, surface, selfMode });
    if (on("E5")) ruleLegibility(rel, text, ext);
    if (on("E2") && surface)
      ruleDuplicates({ file: rel, raw, text, ext, surface });
    if (
      on("E7") &&
      !selfMode &&
      (raw + JSON.stringify(rootPkg)).includes("@shcallaway/gui")
    )
      ruleArchetype(rel, rel, text, ext);
  }
  if (on("E10")) ruleBaseStyles(sources);
  if (on("E4")) {
    // E4 pass.
    for (const id of ["E4"]) if (!results.has(id)) rule(id, RULES[id]);
    ruleSurface(targetDir);
    for (const id of ["E4"]) if (!on(id)) results.delete(id);
  }
  if (on("E6")) await ruleVersionPin(ignore);
  if (on("A1") && !selfMode) {
    const status = agentsStatus(targetDir);
    if (status.state !== "current")
      hit(
        "A1",
        `AGENTS.md gui block ${status.state}`,
        "AGENTS.md",
        status.state,
      );
  } else results.delete("A1");

  const counts = {};
  for (const r of results.values()) {
    if (r.unknown) continue;
    counts[r.id] = total(r);
    for (const [kind, n] of Object.entries(r.kinds))
      counts[`${r.id}/${kind}`] = n;
  }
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
    const top = Number(option("top", "5"));
    console.log(
      `gui-check ${kitVersion}  ${basename(targetDir)}${selfMode ? " (gui)" : ""}  ${files.length} files scanned  (report-only${flag("ratchet") ? ", ratchet" : ""})`,
    );
    for (const r of results.values()) {
      console.log(`\n${r.id}  ${r.title}: ${r.unknown ? "n/a" : total(r)}`);
      for (const [kind, n] of Object.entries(r.kinds).toSorted(
        (a, b) => b[1] - a[1],
      )) {
        const sample = [...(r.samples[kind] ?? [])].slice(0, 4).join(", ");
        console.log(
          `    ${String(n).padStart(5)}  ${kind}${sample && r.id !== "E1" ? `  (${sample})` : ""}`,
        );
      }
      const worst = Object.entries(r.files)
        .toSorted((a, b) => b[1] - a[1])
        .slice(0, top);
      if (worst.length && r.id !== "E6")
        console.log(
          `    top files: ${worst.map(([f, n]) => `${f} ${n}`).join(", ")}`,
        );
      for (const note of r.notes) console.log(`    note: ${note}`);
    }
  }

  if (flag("write-baseline")) {
    if (option("rules", "")) {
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
  } else if (existsSync(baselinePath)) {
    const base = readJson(baselinePath).counts ?? {};
    // E6 depends on what was published last, not on this repo's code, so it is
    // reported but never gates --ratchet. Advisory rules (E16) are judgment
    // calls with known false positives: reported, never gating.
    const grew = Object.entries(counts)
      .filter(
        ([key, n]) =>
          !key.startsWith("E6") &&
          !ADVISORY.has(key.split("/")[0]) &&
          n > (base[key] ?? 0),
      )
      .map(([key, n]) => `${key}: ${base[key] ?? 0} -> ${n}`);
    const shrank = Object.entries(base).filter(
      ([key, n]) => (counts[key] ?? 0) < n,
    ).length;
    if (!flag("json")) {
      console.log(
        `\nbaseline ${relative(process.cwd(), baselinePath)}: ${grew.length ? `${grew.length} above` : "none above"}${shrank ? `, ${shrank} improved (run --write-baseline to lock it in)` : ""}`,
      );
      for (const line of grew) console.log(`    above baseline  ${line}`);
    }
    if (flag("ratchet") && grew.length) {
      console.error(
        `\ngui-check --ratchet: ${grew.length} count(s) grew above the baseline`,
      );
      process.exit(1);
    }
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

if (command === "agents") runAgents();
else if (command === "fleet") await runFleet();
else await runReport();
