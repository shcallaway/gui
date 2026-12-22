/**
 * The one status vocabulary for resources (Atlassian's Lozenge and Primer's
 * StateLabel keep a fixed set too): each key has one colour and one label, so
 * "connected" and "healthy" can never both exist. Apps pass the key, never a
 * colour, a variant or their own words.
 */
const statuses = ["ok", "attention", "failing", "off", "pending"] as const;

type Status = (typeof statuses)[number];

/**
 * The label for each status that shows a badge. `ok` has none: Polaris does
 * not badge the default state, so a healthy or finished item shows nothing.
 */
const statusLabel: Record<Exclude<Status, "ok">, string> = {
  attention: "Needs attention",
  failing: "Failing",
  off: "Off",
  pending: "Pending",
};

export { statusLabel };
export type { Status };
