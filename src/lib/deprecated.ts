import { hasText } from "./has-text";
const warned = new Set<string>();

/**
 * Dev-only, once-per-name notice that an export is deprecated (`replacement`
 * null: unused, deleted in the next major unless an app adopts it). Silent in
 * production builds, and silent where `process` does not exist and the
 * bundler did not replace `process.env.NODE_ENV`.
 */
export function warnDeprecated(
  name: string,
  replacement: string | null,
  removedIn = "2.0.0",
) {
  if (warned.has(name)) return;
  let production = true;
  try {
    production = process.env.NODE_ENV === "production";
  } catch {
    // No `process` and no bundler replacement: stay quiet.
  }
  if (production) return;
  warned.add(name);
  console.warn(
    hasText(replacement)
      ? `[@shcallaway/gui] ${name} is deprecated and will be removed in ${removedIn}. Use ${replacement}.`
      : `[@shcallaway/gui] ${name} has no consumers and will be removed in ${removedIn} unless an app adopts it.`,
  );
}
