import { hasText } from "../lib/has-text";
import { type BlockInput, renderBlocks } from "./blocks";
import {
  type HtmlAction,
  type HtmlPageOptions,
  renderActions,
  renderDocument,
  renderFooter,
  renderTopbar,
} from "./document";
import { escapeHtml, linkAttrs, renderInline } from "./escape";
import { type PageStatus, renderLiveConfig, renderStatus } from "./live-status";

export interface PortalItem {
  title: string;
  description?: string;
  /** Makes the whole card a link. Without it the card is plain text. */
  href?: string;
}

export interface PortalSection {
  title: string;
  description?: string;
  items?: readonly PortalItem[];
  /** Long-form content instead of (or after) the cards. */
  blocks?: readonly BlockInput[];
}

export interface PortalPageOptions extends HtmlPageOptions {
  /** Hero actions: one `primary`, the rest `link`. */
  actions?: readonly HtmlAction[];
  /** A value to copy straight from the hero, such as the MCP endpoint. */
  copy?: { label?: string; value: string };
  /** Live badge in the hero, e.g. the service's own health. */
  status?: PageStatus;
  sections?: readonly PortalSection[];
}

/**
 * A portal or landing page: a left-aligned hero (title, one line, status,
 * the value to copy, one primary action), then sections of cards or prose.
 */
export function renderPortalPage(options: PortalPageOptions): string {
  const status = renderStatus(options.status);
  const copy = options.copy
    ? renderBlocks([
        {
          kind: "code",
          code: options.copy.value,
          ...(options.copy.label === undefined
            ? {}
            : { label: options.copy.label }),
          wrap: true,
        },
      ])
    : "";
  const sections = (options.sections ?? [])
    .map((section) => {
      const items =
        section.items !== undefined && section.items.length > 0
          ? `<ul class="gui-grid">${section.items
              .map((item) => {
                const attrs = hasText(item.href) ? linkAttrs(item.href) : "";
                const title = attrs
                  ? `<a ${attrs}>${escapeHtml(item.title)}</a>`
                  : escapeHtml(item.title);
                return `<li class="gui-item"><h3>${title}</h3>${hasText(item.description) ? `<p>${renderInline(item.description)}</p>` : ""}</li>`;
              })
              .join("")}</ul>`
          : "";
      const prose =
        section.blocks !== undefined && section.blocks.length > 0
          ? `<div class="gui-prose">${renderBlocks(section.blocks)}</div>`
          : "";
      return `<section class="gui-section"><h2>${escapeHtml(section.title)}</h2>${hasText(section.description) ? `<p>${renderInline(section.description)}</p>` : ""}${items}${prose}</section>`;
    })
    .join("");

  const page = `<div class="gui-page">${renderTopbar(options)}<main class="gui-main"><header class="gui-hero"><h1>${escapeHtml(options.title)}</h1>${hasText(options.description) ? `<p>${renderInline(options.description)}</p>` : ""}${status ? `<div class="gui-head-row">${status}</div>` : ""}${copy}${renderActions(options.actions)}</header>${sections}</main>${renderFooter(options)}</div>`;

  return renderDocument(options, {
    body: page,
    script: true,
    config: renderLiveConfig(options.status?.live),
  });
}
