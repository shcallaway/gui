/** True when the value is neither `null` nor `undefined`. */
export function isPresent<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

/**
 * True when a React child would render something: not `null`, `undefined`, a
 * boolean (`cond && <X />` yields `false`) or the empty string.
 */
export function hasNode(value: React.ReactNode): boolean {
  return (
    value !== null &&
    value !== undefined &&
    typeof value !== "boolean" &&
    value !== ""
  );
}
