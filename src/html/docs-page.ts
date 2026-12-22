import { hasText } from "../lib/has-text";
import { type BlockInput, renderBlocks } from "./blocks";
import {
  type HtmlAction,
  type HtmlLink,
  type HtmlPageOptions,
  renderActions,
  renderDocument,
  renderFooter,
  renderTopbar,
} from "./document";
import { escapeHtml, linkAttrs, renderInline, slugify } from "./escape";
import { type PageStatus, renderLiveConfig, renderStatus } from "./live-status";

export interface DocsSection {
  /** Heading text. Becomes an entry in the table of contents. */
  title: string;
  /** Anchor id; defaults to a slug of the title. */
  id?: string;
  blocks: readonly BlockInput[];
}

export interface DocsPageOptions extends HtmlPageOptions {
  sections: readonly DocsSection[];
  /** Header actions: the first `primary` is the one decided action. */
  actions?: readonly HtmlAction[];
  /** Short plain lines under the title ("Updated Nov 22", "5 min"). */
  meta?: readonly string[];
  /** Live badge in the header, e.g. the service's own health. */
  status?: PageStatus;
  /**
   * Table of contents. `auto` (default) shows it from three sections up,
   * `false` hides it. It is a real in-page index: anchors to this page only.
   */
  toc?: "auto" | boolean;
  /** Footer navigation to the neighbouring pages. */
  previous?: HtmlLink;
  next?: HtmlLink;
}

/**
 * A documentation page: header (title, description, actions), optional table
 * of contents, the sections as long-form prose, previous and next links.
 */
export function renderDocsPage(options: DocsPageOptions): string {
  const used = new Set<string>();
  const sections = options.sections.map((section) => ({
    ...section,
    id: section.id ?? slugify(section.title, used),
  }));
  for (const s of sections) used.add(s.id);
  const showToc =
    options.toc === true || (options.toc !== false && sections.length >= 3);

  const toc = showToc
    ? `<aside class="gui-toc"><nav aria-label="On this page"><p>On this page</p><ol>${sections
        .map(
          (s) =>
            `<li data-level="2"><a href="#${escapeHtml(s.id)}">${renderInline(s.title)}</a></li>`,
        )
        .join("")}</ol></nav></aside>`
    : "";

  const body = sections
    .map(
      (s) =>
        `<h2 id="${escapeHtml(s.id)}">${renderInline(s.title)}</h2>${renderBlocks(s.blocks, used)}`,
    )
    .join("");

  const pagerLinks: [string, HtmlLink | undefined, string][] = [
    ["previous", options.previous, "Previous"],
    ["next", options.next, "Next"],
  ];
  const pager =
    options.previous || options.next
      ? `<nav class="gui-pager" aria-label="Pages">${pagerLinks
          .map(([dir, l, label]) => {
            const attrs = l ? linkAttrs(l.href) : "";
            return l && attrs
              ? `<a ${attrs} data-dir="${dir}"><small>${label}</small><strong>${escapeHtml(l.label)}</strong></a>`
              : "";
          })
          .join("")}</nav>`
      : "";

  const status = renderStatus(options.status);
  const page = `<div class="gui-page">${renderTopbar(options)}<main class="gui-main"><header class="gui-head"><div class="gui-head-row"><h1>${escapeHtml(options.title)}</h1>${status}</div>${hasText(options.description) ? `<p>${renderInline(options.description)}</p>` : ""}${
    options.meta !== undefined && options.meta.length > 0
      ? `<div class="gui-meta">${options.meta.map((m) => `<span>${escapeHtml(m)}</span>`).join("")}</div>`
      : ""
  }${renderActions(options.actions)}</header><div class="gui-docs">${toc}<div class="gui-docs-content"><article class="gui-prose">${body}</article>${pager}</div></div></main>${renderFooter(options)}</div>`;

  return renderDocument(options, {
    body: page,
    script: true,
    config: renderLiveConfig(options.status?.live),
  });
}
