const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/** Escape a value for interpolation into HTML text or attribute content. */
export function escapeHtml(value: unknown): string {
  return String(value).replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch] ?? ch);
}

/** A URL a rendered page may link to: web, same-site, anchor or mail. */
const SAFE_HREF = /^(?:https?:\/\/|\/(?!\/)|#|mailto:)/i;

function safeHref(href: string): string | null {
  const value = href.trim();
  return SAFE_HREF.test(value) ? value : null;
}

/** `href` attribute plus `rel` for links that leave the site. */
export function linkAttrs(href: string): string {
  const safe = safeHref(href);
  if (!safe) return "";
  const external = /^https?:\/\//i.test(safe);
  return `href="${escapeHtml(safe)}"${external ? ' rel="noreferrer noopener"' : ""}`;
}

/**
 * The only inline markup authored copy may use: `code`, **bold** and
 * [label](url). Everything else is escaped, and a link whose URL is not
 * web, same-site, anchor or mailto renders as its label, so a string from
 * data can never inject markup or a `javascript:` link.
 */
export function renderInline(text: string): string {
  // oxlint-disable-next-line typescript/no-unnecessary-type-conversion -- data from untyped JS callers may not be a string; coercing keeps the renderer from throwing
  return String(text)
    .split(/(`[^`]*`)/)
    .map((part, index) => {
      if (index % 2 === 1)
        return `<code>${escapeHtml(part.slice(1, -1))}</code>`;
      return escapeHtml(part)
        .replace(
          /\[([^\]]+)\]\(([^)\s]+)\)/g,
          (_, label: string, href: string) => {
            const attrs = linkAttrs(href.replace(/&amp;/g, "&"));
            return attrs ? `<a ${attrs}>${label}</a>` : label;
          },
        )
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    })
    .join("");
}

/** Lowercase, hyphenated id for a heading; `used` keeps ids unique. */
export function slugify(text: string, used: Set<string>): string {
  const base =
    text
      .toLowerCase()
      .replace(/`/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "section";
  let id = base;
  for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
  used.add(id);
  return id;
}
