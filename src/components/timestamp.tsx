import { formatTimestamp } from "../lib/time";

interface TimestampProps {
  /** A Date, an ISO string or epoch milliseconds; gui formats it. */
  value: Date | string | number;
}

/**
 * A point in time in the one format every screen uses. Apps never format
 * dates themselves, so "Added Nov 7" and "4 hours ago" cannot both exist for one date.
 */
function Timestamp({ value }: TimestampProps) {
  const stamp = formatTimestamp(value);
  return (
    <time dateTime={stamp.iso} title={stamp.full} className="tabular-nums">
      {stamp.text}
    </time>
  );
}

export { Timestamp };
export type { TimestampProps };
