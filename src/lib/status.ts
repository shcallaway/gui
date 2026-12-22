/**
 * The one status vocabulary for resources (Atlassian's Lozenge and Primer's
 * StateLabel keep a fixed set too): each key has one colour and one label, so
 * "connected" and "healthy" can never both exist. Apps pass the key, never a
 * colour, a variant or their own words.
 */
const statuses = ["ok", "attention", "failing", "off", "pending"] as const;

type Status = (typeof statuses)[number];

const statusLabel: Record<Status, string> = {
  ok: "Healthy",
  attention: "Needs attention",
  failing: "Failing",
  off: "Off",
  pending: "Pending",
};

export { statusLabel };
export type { Status };
