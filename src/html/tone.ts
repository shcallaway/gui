/** The shared status vocabulary (Badge, Alert, StatusDot, Toast). */
export type HtmlTone = "neutral" | "info" | "success" | "warning" | "danger";

/** Accepts the legacy `error` spelling the first status pages used. */
export type HtmlToneInput = HtmlTone | "error";

export function normalizeTone(tone: HtmlToneInput | undefined): HtmlTone {
  if (tone === "error") return "danger";
  return tone ?? "neutral";
}

/** Lucide paths, one glyph per tone. */
export const TONE_ICONS: Record<HtmlTone, string> = {
  success: '<path d="M20 6 9 17l-5-5"/>',
  danger: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  warning:
    '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  neutral: '<circle cx="12" cy="12" r="10"/>',
};

export function toneIcon(tone: HtmlTone): string {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TONE_ICONS[tone]}</svg>`;
}
