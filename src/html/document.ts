import { htmlCss } from "./css";
import { interFontFace } from "./font.generated";
import { escapeHtml, linkAttrs, renderInline } from "./escape";
import { PAGE_SCRIPT } from "./live-status";

export interface HtmlLink {
  label: string;
  href: string;
}

export interface HtmlAction extends HtmlLink {
  /** `primary` is the one decided action; use at most one per page. */
  variant?: "primary" | "secondary" | "outline" | "link";
}

/** What every page renderer accepts. */
export interface HtmlPageOptions {
  /** The page's heading. Plain text, escaped. */
  title: string;
  /** One line under the title. Inline markup allowed (code, bold, links). */
  description?: string;
  /** Product name shown in the top bar. Without it there is no top bar. */
  brand?: string;
  /** Where the brand links. Default `/`. */
  brandHref?: string;
  /** Top-bar links, right-aligned. */
  nav?: readonly HtmlLink[];
  /** Footer line. Inline markup allowed. */
  footerText?: string;
  /** Footer links. */
  footerLinks?: readonly HtmlLink[];
  /**
   * Colour mode. `system` (default) follows `prefers-color-scheme`; `light`
   * and `dark` force one, the same rule as the `.light` / `.dark` class on
   * theme.css.
   */
  theme?: "system" | "light" | "dark";
  /** Document title; defaults to the title (plus the brand when given). */
  documentTitle?: string;
  /** `<meta name="description">`; defaults to a plain-text `description`. */
  metaDescription?: string;
  /** `<html lang>`. Default `en`. */
  lang?: string;
  /** CSP nonce for the inline `<style>` and `<script>`. */
  nonce?: string;
  /** Trusted markup appended to `<head>` (favicon, font stylesheet link). */
  head?: string;
  /** Embed the house font (Inter Variable, latin). Default true; pass false when `head` loads it. */
  font?: boolean;
}

export function renderActions(actions: readonly HtmlAction[] | undefined) {
  if (!actions?.length) return "";
  return `<div class="gui-actions">${actions
    .map((action) => {
      const attrs = linkAttrs(action.href);
      if (!attrs) return "";
      return action.variant === "link"
        ? `<a class="gui-link" ${attrs}>${escapeHtml(action.label)}</a>`
        : `<a class="gui-btn" data-variant="${action.variant ?? "secondary"}" ${attrs}>${escapeHtml(action.label)}</a>`;
    })
    .join("")}</div>`;
}

export function renderTopbar(
  options: HtmlPageOptions,
  width?: "narrow",
): string {
  if (!options.brand) return "";
  return `<header class="gui-topbar"><div class="gui-topbar-in"${width ? ` data-width="${width}"` : ""}><a class="gui-brand" href="${escapeHtml(options.brandHref ?? "/")}">${escapeHtml(options.brand)}</a>${
    options.nav?.length
      ? `<nav class="gui-nav" aria-label="Site">${options.nav
          .map((l) => {
            const attrs = linkAttrs(l.href);
            return attrs ? `<a ${attrs}>${escapeHtml(l.label)}</a>` : "";
          })
          .join("")}</nav>`
      : ""
  }</div></header>`;
}

export function renderFooter(
  options: HtmlPageOptions,
  width?: "narrow",
): string {
  if (!options.footerText && !options.footerLinks?.length) return "";
  return `<footer class="gui-footer"${width ? ` data-width="${width}"` : ""}>${options.footerText ? `<p>${renderInline(options.footerText)}</p>` : ""}${
    options.footerLinks?.length
      ? `<nav aria-label="Footer">${options.footerLinks
          .map((l) => {
            const attrs = linkAttrs(l.href);
            return attrs ? `<a ${attrs}>${escapeHtml(l.label)}</a>` : "";
          })
          .join("")}</nav>`
      : ""
  }</footer>`;
}

/** Plain text of an inline-markup string, for `<meta>` and `<title>`. */
export function plainText(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[`*]/g, "");
}

/** The complete document around a page's body. */
export function renderDocument(
  options: HtmlPageOptions,
  parts: { body: string; script?: boolean; config?: string },
): string {
  const title =
    options.documentTitle ??
    (options.brand && options.brand !== options.title
      ? `${options.title} · ${options.brand}`
      : options.title);
  const description = options.metaDescription ?? options.description;
  const nonce = options.nonce ? ` nonce="${escapeHtml(options.nonce)}"` : "";
  const theme = options.theme ?? "system";
  return [
    "<!doctype html>",
    `<html lang="${escapeHtml(options.lang ?? "en")}"${theme === "system" ? "" : ` class="${theme}"`}>`,
    "<head>",
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1">',
    '<meta name="color-scheme" content="light dark">',
    `<title>${escapeHtml(plainText(title))}</title>`,
    description
      ? `<meta name="description" content="${escapeHtml(plainText(description))}">`
      : "",
    `<style${nonce}>${options.font === false ? "" : interFontFace}${htmlCss}</style>`,
    options.head ?? "",
    "</head>",
    "<body>",
    parts.body,
    parts.config ?? "",
    parts.script ? `<script${nonce}>${PAGE_SCRIPT}</script>` : "",
    "</body>",
    "</html>",
  ].join("");
}
