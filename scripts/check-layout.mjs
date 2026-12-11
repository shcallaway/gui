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

async function collectFiles(path) {
  const info = await stat(path);
  if (info.isFile()) return extensions.has(extname(path)) ? [path] : [];

  const entries = await readdir(path, { withFileTypes: true });
  const files = await Promise.all(
    entries
      .filter(
        (entry) =>
          entry.isFile() ||
          (entry.isDirectory() && !ignoredDirectories.has(entry.name)),
      )
      .map((entry) => collectFiles(resolve(path, entry.name))),
  );
  return files.flat();
}

function centeredWidthViolations(source) {
  const attributes = source.matchAll(
    /className\s*=\s*(?:\{\s*)?["'`]([^"'`]*)["'`](?:\s*\})?/g,
  );

  return [...attributes]
    .filter((match) => /(?:^|\s)mx-auto(?:\s|$)/.test(match[1]))
    .filter((match) => /(?:^|\s)(?:[a-z]+:)*max-w-/.test(match[1]))
    .map((match) => ({
      index: match.index ?? 0,
      classes: match[1].trim().replace(/\s+/g, " "),
    }));
}

function pageRhythmViolations(source) {
  const openings = source.matchAll(
    /<(?:AppPage|MarketingPage|Page)\b[^>]*className\s*=\s*(?:\{\s*)?["'`]([^"'`]*)["'`](?:\s*\})?[^>]*>/g,
  );

  return [...openings]
    .filter((match) => /(?:^|\s)(?:[a-z]+:)*space-y-/.test(match[1]))
    .map((match) => ({
      index: match.index ?? 0,
      classes: match[1].trim().replace(/\s+/g, " "),
    }));
}

function pageHeaderMarginViolations(source) {
  const openings = source.matchAll(
    /<PageHeader\b[^>]*className\s*=\s*(?:\{\s*)?["'`]([^"'`]*)["'`](?:\s*\})?[^>]*>/g,
  );

  return [...openings]
    .filter((match) => /(?:^|\s)(?:[a-z]+:)*m[bt]-/.test(match[1]))
    .map((match) => ({
      index: match.index ?? 0,
      classes: match[1].trim().replace(/\s+/g, " "),
    }));
}

function headerlessCardContentViolations(source) {
  const tokens = source.matchAll(
    /<\/Card\s*>|<Card(?:\s|>)|<CardHeader(?:\s|>)|<CardContent\b[^>]*>/g,
  );
  const cards = [];
  const violations = [];

  for (const token of tokens) {
    const value = token[0];
    if (value.startsWith("</Card")) {
      cards.pop();
    } else if (value.startsWith("<CardHeader")) {
      if (cards.length > 0) cards[cards.length - 1].hasHeader = true;
    } else if (value.startsWith("<CardContent")) {
      const card = cards.at(-1);
      if (card && !card.hasHeader) {
        violations.push({ index: token.index ?? 0 });
      }
    } else {
      cards.push({ hasHeader: false });
    }
  }

  return violations;
}

function rawControlGroupViolations(source) {
  const groups = source.matchAll(
    /<(?:div|form)\b[^>]*className\s*=\s*(?:\{\s*)?["'`]([^"'`]*(?:flex|grid)[^"'`]*gap-[^"'`]*)["'`](?:\s*\})?[^>]*>\s*<(?:Input|Select)\b[\s\S]{0,800}?\/>\s*<Button\b/g,
  );

  return [...groups]
    .filter(
      (match) =>
        !/(?:^|\s)flex-col(?:\s|$)/.test(match[1]) ||
        /(?:^|\s)(?:sm|md|lg):flex-row(?:\s|$)/.test(match[1]),
    )
    .map((match) => ({
      index: match.index ?? 0,
      classes: match[1].trim().replace(/\s+/g, " "),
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
