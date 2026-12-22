import { hasText } from "../lib/has-text";
/**
 * Server-rendered one-screen messages in the house style, for backends with
 * no React frontend (OAuth callbacks, "connected, you can close this
 * window", setup errors, an unknown client). The output is a complete,
 * self-contained HTML document; its CSS is generated from theme.css like every
 * other /html page, light and dark.
 *
 *   import { renderStatusPage } from "@shcallaway/gui/html";
 *
 *   res.type("html").send(
 *     renderStatusPage({
 *       brand: "spotify-mcp",
 *       tone: "success",
 *       title: "Spotify connected",
 *       message: "You can close this window.",
 *     }),
 *   );
 */
import { htmlCss } from "./css";
import { type HtmlAction, renderActions } from "./document";
import { escapeHtml, renderInline } from "./escape";
import {
  type PageStatus,
  renderLiveConfig,
  renderStatus,
  PAGE_SCRIPT,
} from "./live-status";
import { type HtmlToneInput, normalizeTone, toneIcon } from "./tone";

/** `error` is the original spelling of `danger`; both work. */
export type StatusPageTone = HtmlToneInput;

export interface StatusPageOptions {
  title: string;
  /** Plain-text paragraph(s). Escaped. */
  message?: string | readonly string[];
  /** Short list under the message (what to do next). Inline markup allowed. */
  items?: readonly string[];
  /**
   * Trusted HTML rendered after `message` (e.g. `<p>Connected as <strong>…`).
   * Escape every interpolated value with `escapeHtml`.
   */
  bodyHtml?: string;
  /** Actions under the message; one `primary` at most. */
  actions?: readonly HtmlAction[];
  tone?: StatusPageTone;
  /** Small product label shown above the card, e.g. "spotify-mcp". */
  brand?: string;
  /** Document title; defaults to `title` (plus brand when given). */
  documentTitle?: string;
  /** Live badge under the title, see `LiveStatusOptions`. */
  status?: PageStatus;
  /** Colour mode: `system` (default) follows the OS, or force one. */
  theme?: "system" | "light" | "dark";
  /** CSP nonce for the inline style and script. */
  nonce?: string;
}

/** Inline stylesheet shared by every /html page. Generated from theme.css. */
export const statusPageCss = htmlCss;

function toMessages(message: StatusPageOptions["message"]): readonly string[] {
  if (message === undefined) return [];
  return typeof message === "string" ? [message] : message;
}

/** Render a complete HTML document for a one-screen status message. */
export function renderStatusPage(options: StatusPageOptions): string {
  const tone = normalizeTone(options.tone);
  const messages = toMessages(options.message);
  const documentTitle =
    options.documentTitle ??
    (hasText(options.brand)
      ? `${options.title} · ${options.brand}`
      : options.title);
  const nonce = hasText(options.nonce)
    ? ` nonce="${escapeHtml(options.nonce)}"`
    : "";
  const theme = options.theme ?? "system";
  const live =
    options.status?.live !== undefined
      ? renderLiveConfig(options.status.live)
      : "";
  const hasScript = Boolean(live);

  return [
    "<!doctype html>",
    `<html lang="en"${theme === "system" ? "" : ` class="${theme}"`}>`,
    "<head>",
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1">',
    '<meta name="color-scheme" content="light dark">',
    `<title>${escapeHtml(documentTitle)}</title>`,
    `<style${nonce}>${htmlCss}</style>`,
    "</head>",
    "<body>",
    '<div class="gui-page"><main class="gui-center"><div class="gui-message">',
    hasText(options.brand)
      ? `<div class="gui-brand-above">${escapeHtml(options.brand)}</div>`
      : "",
    `<div class="gui-card" data-tone="${tone}">`,
    `<div class="gui-icon">${toneIcon(tone)}</div>`,
    `<h1>${escapeHtml(options.title)}</h1>`,
    '<div class="gui-body">',
    ...messages.map((m) => `<p>${escapeHtml(m)}</p>`),
    options.items !== undefined && options.items.length > 0
      ? `<ul>${options.items.map((i) => `<li>${renderInline(i)}</li>`).join("")}</ul>`
      : "",
    options.bodyHtml ?? "",
    options.status
      ? `<p>${renderStatus(options.status, { detail: false })}</p>`
      : "",
    "</div>",
    renderActions(options.actions),
    "</div></div></main></div>",
    live,
    hasScript ? `<script${nonce}>${PAGE_SCRIPT}</script>` : "",
    "</body>",
    "</html>",
  ].join("");
}
