const timestampFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
});

const relativeFormat = new Intl.RelativeTimeFormat("en-US", {
  numeric: "auto",
});

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["day", 24 * 60 * 60 * 1000],
  ["hour", 60 * 60 * 1000],
  ["minute", 60 * 1000],
];

function relative(date: Date): string | undefined {
  const diff = date.getTime() - Date.now();
  if (Math.abs(diff) >= WEEK_MS) return undefined;
  for (const [unit, ms] of UNITS) {
    if (Math.abs(diff) >= ms)
      return relativeFormat.format(Math.trunc(diff / ms), unit);
  }
  return "just now";
}

/**
 * The one timestamp format: "4 hours ago" within the last week, then
 * "Dec 22, 2026, 8:28 AM" (Primer, GitHub). `full` is always the dated form,
 * for the `title` tooltip. Apps pass a Date, an ISO string or epoch ms.
 */
export function formatTimestamp(value: Date | string | number): {
  iso: string | undefined;
  text: string;
  full: string;
} {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime()))
    return { iso: undefined, text: String(value), full: String(value) };
  const full = timestampFormat.format(date);
  return { iso: date.toISOString(), text: relative(date) ?? full, full };
}
