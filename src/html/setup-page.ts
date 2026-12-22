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
import { escapeHtml, renderInline } from "./escape";
import {
  type PageStatus,
  renderBadge,
  renderLiveConfig,
  renderStatus,
  type StatusState,
  UNKNOWN_STATE,
} from "./live-status";
import type { HtmlToneInput } from "./tone";

export interface SetupStep {
  title: string;
  blocks: readonly BlockInput[];
}

export interface SetupConnection {
  /** What is connected: "Spotify", "Vercel account". */
  label: string;
  /** One line about it: the account name, the last sync. */
  description?: string;
  /** Its state when the page was rendered. Never a build-time guess. */
  state?: StatusState;
  /**
   * Keep the badge current from the page's live status response: the dotted
   * path of this connection's value in the JSON (e.g. `connections.spotify`).
   * Needs `status.live` on the page.
   */
  liveField?: string;
  /** What to do about it: Connect, Reconnect. */
  action?: HtmlAction;
}

export interface SetupNotice {
  tone?: HtmlToneInput;
  title?: string;
  text: string | readonly string[];
}

export interface SetupTroubleshooting {
  problem: string;
  fix: string;
}

export interface SetupPageOptions extends HtmlPageOptions {
  /**
   * The server's own health badge. Give it `live` and the page asks the
   * server instead of printing whatever was true at build time.
   */
  status?: PageStatus;
  /** Header actions, e.g. one primary "Open account". */
  actions?: readonly HtmlAction[];
  /** The URL clients connect to; shown first, with a copy button. */
  endpoint?: { url: string; label?: string };
  /** Guidance that applies before step one (sandbox mode, invite only). */
  notice?: SetupNotice;
  /** Accounts this server connects to, with their state. */
  connections?: readonly SetupConnection[];
  /** The ordered setup guide. */
  steps: readonly SetupStep[];
  /** Symptom and fix pairs, shown after the steps. */
  troubleshooting?: readonly SetupTroubleshooting[];
}

/**
 * Setup and status for a hosted server (an MCP server's `/` or `/setup`):
 * header with the live health badge, the endpoint to copy, a notice,
 * connect state per account, the numbered guide and a troubleshooting list.
 */
export function renderSetupPage(options: SetupPageOptions): string {
  const status = renderStatus(options.status);
  const endpoint = options.endpoint
    ? renderBlocks([
        {
          kind: "code",
          code: options.endpoint.url,
          label: options.endpoint.label ?? "Endpoint",
          wrap: true,
        },
      ])
    : "";
  const notice = options.notice
    ? renderBlocks([
        {
          kind: "callout",
          tone: options.notice.tone ?? "info",
          ...(options.notice.title === undefined
            ? {}
            : { title: options.notice.title }),
          text: options.notice.text,
        },
      ])
    : "";

  const connections =
    options.connections !== undefined && options.connections.length > 0
      ? `<section aria-label="Connections"><ul class="gui-card gui-rows" data-flush>${options.connections
          .map((c) => {
            const state: StatusState = c.state ?? UNKNOWN_STATE;
            const live =
              hasText(c.liveField) && options.status?.live !== undefined
                ? ` data-live-status data-live-field="${escapeHtml(c.liveField)}"`
                : "";
            return `<li class="gui-row"><div class="gui-row-text"><strong>${escapeHtml(c.label)}</strong>${hasText(c.description) ? `<span>${renderInline(c.description)}</span>` : ""}</div><div class="gui-row-end">${renderBadge(state, `role="status"${live}`)}${c.action ? renderActions([{ ...c.action, variant: c.action.variant ?? "outline" }]) : ""}</div></li>`;
          })
          .join("")}</ul></section>`
      : "";

  const guide = `<div class="gui-prose">${notice}${renderBlocks([{ kind: "steps", steps: options.steps }])}</div>`;

  const trouble =
    options.troubleshooting !== undefined && options.troubleshooting.length > 0
      ? `<section class="gui-section"><h2>Troubleshooting</h2><dl class="gui-faq">${options.troubleshooting
          .map(
            (t) =>
              `<div><dt>${renderInline(t.problem)}</dt><dd>${renderInline(t.fix)}</dd></div>`,
          )
          .join("")}</dl></section>`
      : "";

  const page = `<div class="gui-page">${renderTopbar(options)}<main class="gui-main"><header class="gui-head"><div class="gui-head-row"><h1>${escapeHtml(options.title)}</h1>${status}</div>${hasText(options.description) ? `<p>${renderInline(options.description)}</p>` : ""}${renderActions(options.actions)}</header><div class="gui-stack">${endpoint}${connections}${guide}${trouble}</div></main>${renderFooter(options)}</div>`;

  return renderDocument(options, {
    body: page,
    script: true,
    config: renderLiveConfig(options.status?.live),
  });
}
