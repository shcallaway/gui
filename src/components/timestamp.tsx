import { formatTimestamp } from "../lib/time";

interface TimestampProps {
  /** A Date, an ISO string or epoch milliseconds; gui formats it. */
  value: Date | string | number;
}

/**
 * A point in time in the one format every screen uses. Apps never format
 * dates themselves, so "Added Nov 7" and "Dec 22, 2026 at 8:28 AM" cannot both exist.
 */
function Timestamp({ value }: TimestampProps) {
  const stamp = formatTimestamp(value);
  return (
    <time dateTime={stamp.iso} className="tabular-nums">
      {stamp.text}
    </time>
  );
}

export { Timestamp };
export type { TimestampProps };
