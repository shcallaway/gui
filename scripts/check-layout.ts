#!/usr/bin/env node

import { readdir, readFile, stat } from "node:fs/promises";
import { extname, resolve } from "node:path";

const extensions = new Set([".js", ".jsx", ".ts", ".tsx"]);
const ignoredDirectories = new Set([
  ".git",
  ".next",
  "build",
  "dist",
  "node_modules",
  "storybook-static",
]);

async function collectFiles(path: string): Promise<string[]> {
  const info = await stat(path);
  if (info.isFile()) return extensions.has(extname(path)) ? [path] : [];

  const entries = await readdir(path, { withFileTypes: true });
  const files = await Promise.all(
    entries
      .filter((entry) =>
        entry.isDirectory()
          ? !ignoredDirectories.has(entry.name)
          : entry.isFile(),
      )
      .map((entry) => collectFiles(resolve(path, entry.name))),
  );
  return files.flat();
}

interface ClassViolation {
  index: number;
  classes: string;
}

/** The class list captured by group 1 of a match, trimmed and on one line. */
function classesOf(match: RegExpMatchArray): string {
  return (match[1] ?? "").trim().replace(/\s+/g, " ");
}

function centeredWidthViolations(source: string): ClassViolation[] {
  const attributes = source.matchAll(
    /className\s*=\s*(?:\{\s*)?["'`]([^"'`]*)["'`](?:\s*\})?/g,
  );

  return [...attributes]
    .filter((match) => /(?:^|\s)mx-auto(?:\s|$)/.test(classesOf(match)))
    .filter((match) => /(?:^|\s)(?:[a-z]+:)*max-w-/.test(classesOf(match)))
    .map((match) => ({
      index: match.index,
      classes: classesOf(match),
    }));
}

function pageRhythmViolations(source: string): ClassViolation[] {
  const openings = source.matchAll(
    /<(?:AppPage|MarketingPage|Page)\b[^>]*className\s*=\s*(?:\{\s*)?["'`]([^"'`]*)["'`](?:\s*\})?[^>]*>/g,
  );

  return [...openings]
    .filter((match) => /(?:^|\s)(?:[a-z]+:)*space-y-/.test(classesOf(match)))
    .map((match) => ({
      index: match.index,
      classes: classesOf(match),
    }));
}

function pageHeaderMarginViolations(source: string): ClassViolation[] {
  const openings = source.matchAll(
    /<PageHeader\b[^>]*className\s*=\s*(?:\{\s*)?["'`]([^"'`]*)["'`](?:\s*\})?[^>]*>/g,
  );

  return [...openings]
    .filter((match) => /(?:^|\s)(?:[a-z]+:)*m[bt]-/.test(classesOf(match)))
    .map((match) => ({
      index: match.index,
      classes: classesOf(match),
    }));
}

function headerlessCardContentViolations(source: string): { index: number }[] {
  const tokens = source.matchAll(
    /<\/Card\s*>|<Card(?:\s|>)|<CardHeader(?:\s|>)|<CardContent\b[^>]*>/g,
  );
  const cards: { hasHeader: boolean }[] = [];
  const violations: { index: number }[] = [];

  for (const token of tokens) {
    const value = token[0];
    if (value.startsWith("</Card")) {
      cards.pop();
    } else if (value.startsWith("<CardHeader")) {
      const open = cards.at(-1);
      if (open) open.hasHeader = true;
    } else if (value.startsWith("<CardContent")) {
      const card = cards.at(-1);
      if (card !== undefined && !card.hasHeader) {
        violations.push({ index: token.index });
      }
    } else {
      cards.push({ hasHeader: false });
    }
  }

  return violations;
}

function rawControlGroupViolations(source: string): ClassViolation[] {
  const groups = source.matchAll(
    /<(?:div|form)\b[^>]*className\s*=\s*(?:\{\s*)?["'`]([^"'`]*(?:flex|grid)[^"'`]*gap-[^"'`]*)["'`](?:\s*\})?[^>]*>\s*<(?:Input|Select)\b[\s\S]{0,800}?\/>\s*<Button\b/g,
  );

  return [...groups]
    .filter(
      (match) =>
        !/(?:^|\s)flex-col(?:\s|$)/.test(classesOf(match)) ||
        /(?:^|\s)(?:sm|md|lg):flex-row(?:\s|$)/.test(classesOf(match)),
    )
    .map((match) => ({
      index: match.index,
      classes: classesOf(match),
    }));
}

const inputs = process.argv.slice(2);
if (inputs.length === 0) {
  console.error("Usage: gui-check-layout <file-or-directory> [...]");
  process.exit(2);
}

const files = (
  await Promise.all(inputs.map((input) => collectFiles(resolve(input))))
).flat();
let violationCount = 0;

for (const file of files) {
  const source = await readFile(file, "utf8");
  for (const violation of centeredWidthViolations(source)) {
    violationCount += 1;
    const line = source.slice(0, violation.index).split("\n").length;
    console.error(
      `${file}:${line}: project-owned centered width container (${violation.classes})`,
    );
  }
  for (const violation of pageRhythmViolations(source)) {
    violationCount += 1;
    const line = source.slice(0, violation.index).split("\n").length;
    console.error(
      `${file}:${line}: project-owned page rhythm (${violation.classes}); use the rhythm prop`,
    );
  }
  for (const violation of pageHeaderMarginViolations(source)) {
    violationCount += 1;
    const line = source.slice(0, violation.index).split("\n").length;
    console.error(
      `${file}:${line}: PageHeader owns an outer margin (${violation.classes}); let the page stack own route spacing`,
    );
  }
  for (const violation of headerlessCardContentViolations(source)) {
    violationCount += 1;
    const line = source.slice(0, violation.index).split("\n").length;
    console.error(
      `${file}:${line}: CardContent without CardHeader; use CardBody for complete padding`,
    );
  }
  for (const violation of rawControlGroupViolations(source)) {
    violationCount += 1;
    const line = source.slice(0, violation.index).split("\n").length;
    console.error(
      `${file}:${line}: project-owned field/action row (${violation.classes}); use ControlGroup`,
    );
  }
}

if (violationCount > 0) {
  console.error(
    `\n${violationCount} layout violation(s). Use the shared page, card, and control-group composition primitives.`,
  );
  process.exit(1);
}

console.log(`Layout check passed (${files.length} files).`);
