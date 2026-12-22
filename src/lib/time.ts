const timestampFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
});

/** The one timestamp format ("Dec 22, 2026, 8:28 AM"); apps pass a Date, an ISO string or epoch ms. */
export function formatTimestamp(value: Date | string | number): {
  iso: string | undefined;
  text: string;
} {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime()))
    return { iso: undefined, text: String(value) };
  return { iso: date.toISOString(), text: timestampFormat.format(date) };
}
