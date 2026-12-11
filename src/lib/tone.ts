/**
 * The one status vocabulary shared by Badge, Alert, StatusDot and Toast.
 * `neutral` is the quiet default, the other four carry meaning.
 */
export const tones = [
  "neutral",
  "info",
  "success",
  "warning",
  "danger",
] as const;

export type Tone = (typeof tones)[number];
