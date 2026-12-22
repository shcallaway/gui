import { hasText } from "../lib/has-text";
import {
  type HtmlPageOptions,
  renderDocument,
  renderFooter,
  renderTopbar,
} from "./document";
import { escapeHtml, renderInline } from "./escape";

export interface ConsentClient {
  /** The client's registered name. When missing the page shows the id. */
  name?: string;
  id: string;
  /** Only the client's own logo, never a stand-in. Must be https. */
  logoUrl?: string;
}

export interface ConsentGrant {
  label: string;
  /** What it allows, one short line. */
  description?: string;
}

export interface ConsentField {
  name: string;
  label: string;
  placeholder?: string;
  hint?: string;
  /** `password` adds a Show/Hide control. Default `password`. */
  type?: "password" | "text";
  required?: boolean;
}

export interface ConsentPageOptions extends Omit<
  HtmlPageOptions,
  "title" | "description"
> {
  client: ConsentClient;
  /** What is being protected, e.g. "your vault". Used in the heading. */
  resource?: string;
  /** Where approving sends the browser, as the user should read it. */
  destination: string;
  /** What approving grants. A single sentence or a list of grants. */
  grants: string | readonly ConsentGrant[];
  /** Who is approving, when the session is known. */
  signedInAs?: string;
  /** A refusal or validation message from the last attempt. */
  error?: string;
  form: {
    /** POST target. */
    action: string;
    /** Hidden fields the server needs back (request id, signed query). */
    hidden?: Readonly<Record<string, string>>;
    /** A credential the user must enter to approve (e.g. a server token). */
    field?: ConsentField;
    /** Button label, default `Approve`. */
    approveLabel?: string;
    /** Button label, default `Deny`. */
    denyLabel?: string;
    /** Name of the submit buttons, default `action` (values approve, deny). */
    buttonName?: string;
  };
}

/**
 * The OAuth consent page: who is asking, where access goes, what it grants,
 * and exactly two decisions, Approve (the primary action) and Deny. The
 * client name, id and destination are always shown, because a name alone can
 * be chosen by anyone who registers a client.
 */
export function renderConsentPage(options: ConsentPageOptions): string {
  const { client, form } = options;
  const trimmedName = client.name?.trim();
  const clientName =
    trimmedName === undefined || trimmedName === "" ? client.id : trimmedName;
  const heading = `Authorize ${clientName}`;
  const buttonName = escapeHtml(form.buttonName ?? "action");
  const logo =
    hasText(client.logoUrl) && /^https:\/\//i.test(client.logoUrl)
      ? `<img class="gui-logo" src="${escapeHtml(client.logoUrl)}" alt="" width="36" height="36">`
      : "";

  const grants =
    typeof options.grants === "string"
      ? `<p>${renderInline(options.grants)}</p>`
      : `<ul class="gui-grants">${options.grants
          .map(
            (g) =>
              `<li>${escapeHtml(g.label)}${hasText(g.description) ? `<small>${renderInline(g.description)}</small>` : ""}</li>`,
          )
          .join("")}</ul>`;

  const field = form.field
    ? (() => {
        const type = form.field.type ?? "password";
        const id = `field-${escapeHtml(form.field.name)}`;
        return `<div class="gui-field"><label for="${id}">${escapeHtml(form.field.label)}</label><div class="gui-field-row"><input class="gui-input" data-mono id="${id}" name="${escapeHtml(form.field.name)}" type="${type}"${hasText(form.field.placeholder) ? ` placeholder="${escapeHtml(form.field.placeholder)}"` : ""}${form.field.required === false ? "" : " required"} autocomplete="off" autocapitalize="off" spellcheck="false">${type === "password" ? `<button type="button" class="gui-btn" data-variant="outline" data-reveal="${id}" aria-pressed="false">Show</button>` : ""}</div>${hasText(form.field.hint) ? `<p class="gui-hint">${renderInline(form.field.hint)}</p>` : ""}</div>`;
      })()
    : "";

  const hidden = Object.entries(form.hidden ?? {})
    .map(
      ([k, v]) =>
        `<input type="hidden" name="${escapeHtml(k)}" value="${escapeHtml(v)}">`,
    )
    .join("");

  const error = hasText(options.error)
    ? `<div class="gui-callout gui-notice" data-tone="danger" role="alert">${renderInline(options.error)}</div>`
    : "";

  const card = `<div class="gui-dialog"><div class="gui-card gui-dialog-card"><header>${logo}<h1>${escapeHtml(heading)}</h1><p>${escapeHtml(clientName)} ${hasText(options.resource) ? `wants access to ${escapeHtml(options.resource)}` : "is asking for access"}${hasText(options.signedInAs) ? `, as ${escapeHtml(options.signedInAs)}` : ""}.</p></header>${error}<dl class="gui-facts"><div><dt>Client</dt><dd data-mono>${escapeHtml(client.id)}</dd></div><div><dt>Sends access to</dt><dd data-mono>${escapeHtml(options.destination)}</dd></div><div><dt>Allows</dt><dd>${grants}</dd></div></dl><form method="post" action="${escapeHtml(form.action)}">${hidden}${field}<div class="gui-buttons"><button class="gui-btn" data-variant="secondary" type="submit" name="${buttonName}" value="deny" formnovalidate>${escapeHtml(form.denyLabel ?? "Deny")}</button><button class="gui-btn" data-variant="primary" type="submit" name="${buttonName}" value="approve">${escapeHtml(form.approveLabel ?? "Approve")}</button></div></form></div></div>`;

  const title = heading;
  return renderDocument(
    { ...options, title },
    {
      body: `<div class="gui-page">${renderTopbar({ ...options, title })}<main class="gui-center">${card}</main>${renderFooter({ ...options, title })}</div>`,
      script: true,
    },
  );
}
