export type JsonRecord = Record<string, unknown>;

export function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** `JSON.parse` whose result is `unknown`: callers narrow before use. */
export function parseJson(text: string): unknown {
  const value: unknown = JSON.parse(text);
  return value;
}

/** A string-valued field of a parsed JSON object, or `undefined`. */
export function stringField(value: unknown, key: string): string | undefined {
  if (!isRecord(value)) return undefined;
  const field = value[key];
  return typeof field === "string" ? field : undefined;
}

/** A record-valued field of a parsed JSON object, or `undefined`. */
export function recordField(
  value: unknown,
  key: string,
): JsonRecord | undefined {
  if (!isRecord(value)) return undefined;
  const field = value[key];
  return isRecord(field) ? field : undefined;
}

/** The value as an array of unknowns, or `undefined` when it is not an array. */
export function asArray(value: unknown): unknown[] | undefined {
  return Array.isArray(value) ? value : undefined;
}

/** Entries of a parsed JSON array as strings; non-strings are dropped. */
export function stringList(value: unknown): string[] {
  return (asArray(value) ?? []).filter(
    (item): item is string => typeof item === "string",
  );
}
