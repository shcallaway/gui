/**
 * The one status vocabulary for resources (Atlassian's Lozenge and Primer's
 * StateLabel keep a fixed set too): each key has one colour and one label, so
 * "connected" and "healthy" can never both exist. Apps pass the key, never a
 * colour, a variant or their own words.
 */
const statuses = ["ok", "attention", "failing", "off", "pending"] as const;

type Status = (typeof statuses)[number];

const statusLabel: Record<Status, string> = {
  ok: "OK",
  attention: "Needs attention",
  failing: "Failing",
  off: "Off",
  pending: "Pending",
};

/**
 * A status as the tone plus, optionally, the app's own word for it: gui fixes
 * the five tones (colours), the label is the domain word ("Done", "Denied")
 * from a short typed map in the app (Atlassian Lozenge, Primer StateLabel).
 * A bare key uses the set's default label.
 */
type StatusValue = Status | { tone: Status; label: string };

function resolveStatus(value: StatusValue): { tone: Status; label: string } {
  return typeof value === "string"
    ? { tone: value, label: statusLabel[value] }
    : value;
}

export { resolveStatus, statusLabel };
export type { Status, StatusValue };
