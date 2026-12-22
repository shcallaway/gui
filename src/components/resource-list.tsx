import { ChevronRight } from "lucide-react";
import * as React from "react";

import { hasText } from "../lib/has-text";
import { isPresent } from "../lib/present";
import type { Status } from "../lib/status";
import { formatTimestamp } from "../lib/time";
import { BaseButton } from "../primitives/button";
import { OverflowMenu, type OverflowMenuItem } from "./overflow-menu";
import { StatusBadge } from "./status-badge";

/** A row's one primary action: a button, or a link when `href` or `to` is set. */
interface ResourceAction {
  label: string;
  onClick?: () => void;
  href?: string;
  to?: string;
  loading?: boolean;
}

/** An overflow-menu item. `confirm` makes it destructive and asks first (Primer). */
type ResourceMenuItem = OverflowMenuItem;

interface ResourceTimestamp {
  /** "Added", "Last used", "Ran": gui puts it before the date. */
  label?: string;
  /** A Date, an ISO string or epoch milliseconds; gui formats it. */
  at: Date | string | number;
}

interface ResourceListItem {
  id: string;
  title: string;
  description?: string;
  status?: Status;
  /** Dates for the row, in the one format. Never pass a preformatted string. */
  timestamps?: ResourceTimestamp[];
  /**
   * Makes the whole row a link with a chevron (Polaris, Atlassian). Use it to
   * open the thing; there is no "Details" button.
   */
  href?: string;
  to?: string;
  /**
   * Makes the whole row a button that opens something on the same page (a
   * sheet or dialog) instead of navigating: same look as `href`, with a chevron.
   */
  onOpen?: () => void;
  /** A real action on the thing ("Approve", "Retry"), not navigation. */
  action?: ResourceAction;
  menu?: ResourceMenuItem[];
}

interface ResourceListProps {
  items: ResourceListItem[];
  /** Component that renders links (e.g. React Router's `Link`); defaults to `<a>`. */
  linkAs?: React.ElementType | undefined;
  "aria-label"?: string | undefined;
}

function renderLink(
  target: { href?: string | undefined; to?: string | undefined },
  linkAs: React.ElementType | undefined,
  className: string,
  children: React.ReactNode,
) {
  if (linkAs === undefined)
    return (
      <a href={target.href ?? target.to} className={className}>
        {children}
      </a>
    );
  const LinkAs = linkAs;
  return (
    <LinkAs to={target.to} href={target.href} className={className}>
      {children}
    </LinkAs>
  );
}

function RowAction({
  action,
  linkAs,
}: {
  action: ResourceAction;
  linkAs: React.ElementType | undefined;
}) {
  if (action.href !== undefined || action.to !== undefined) {
    return (
      <BaseButton asChild variant="outline" size="sm">
        {renderLink(action, linkAs, "", action.label)}
      </BaseButton>
    );
  }
  return (
    <BaseButton
      type="button"
      variant="outline"
      size="sm"
      loading={action.loading === true}
      onClick={action.onClick}
    >
      {action.label}
    </BaseButton>
  );
}

function RowTitle({
  item,
  linkAs,
}: {
  item: ResourceListItem;
  linkAs: React.ElementType | undefined;
}) {
  // The link or button covers the row; the row's buttons sit above it.
  if (item.onOpen !== undefined)
    return (
      <button
        type="button"
        onClick={item.onOpen}
        className="text-left outline-none after:absolute after:inset-0 focus-visible:underline"
      >
        {item.title}
      </button>
    );
  if (item.href !== undefined || item.to !== undefined)
    return renderLink(
      item,
      linkAs,
      "outline-none after:absolute after:inset-0 focus-visible:underline",
      item.title,
    );
  return <>{item.title}</>;
}

/**
 * The one list for a page of things (Polaris ResourceList): pass data, gui
 * decides the layout. Each row is a title, one description line, a status and
 * dates, with trailing actions on the title line at every width: a row that
 * opens something is a whole-row link with a chevron, a row with a real action
 * has one outline button, and extra or destructive actions live in the "…"
 * menu and always confirm (Primer). Dates are data (Date or ISO), formatted
 * here. It takes no className and no row renderer, so two apps' lists cannot differ.
 */
function ResourceList({
  items,
  linkAs,
  "aria-label": ariaLabel,
}: ResourceListProps) {
  return (
    <ul
      data-slot="resource-list"
      aria-label={ariaLabel}
      className="grid min-w-0 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card"
    >
      {items.map((item) => {
        const stamps = (item.timestamps ?? []).map((stamp) => ({
          label: stamp.label,
          ...formatTimestamp(stamp.at),
        }));
        const linked = item.href !== undefined || item.to !== undefined;
        const navigable = linked || item.onOpen !== undefined;
        const hasMenu = item.menu !== undefined && item.menu.length > 0;
        return (
          <li
            key={item.id}
            data-slot="resource-list-item"
            className="relative grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1 px-4 py-3"
          >
            <div className="min-w-0 space-y-1">
              <div className="text-sm font-medium [overflow-wrap:anywhere]">
                <RowTitle item={item} linkAs={linkAs} />
              </div>
              {hasText(item.description) ? (
                <p className="text-sm text-muted-foreground [overflow-wrap:anywhere]">
                  {item.description}
                </p>
              ) : null}
              {isPresent(item.status) || stamps.length > 0 ? (
                <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground tabular-nums">
                  {isPresent(item.status) ? (
                    <StatusBadge status={item.status} />
                  ) : null}
                  {stamps.map((stamp) => (
                    <span
                      key={`${stamp.label ?? ""}${stamp.iso ?? stamp.text}`}
                    >
                      {hasText(stamp.label) ? `${stamp.label} ` : ""}
                      <time dateTime={stamp.iso}>{stamp.text}</time>
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
            {isPresent(item.action) || hasMenu || navigable ? (
              <div className="relative z-10 -my-1 flex shrink-0 items-center gap-1 self-start">
                {isPresent(item.action) ? (
                  <RowAction action={item.action} linkAs={linkAs} />
                ) : null}
                {hasMenu ? (
                  <OverflowMenu label={item.title} items={item.menu ?? []} />
                ) : null}
                {navigable && !isPresent(item.action) ? (
                  <ChevronRight
                    aria-hidden="true"
                    className="pointer-events-none size-4 text-muted-foreground"
                  />
                ) : null}
              </div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export { ResourceList };
export type {
  ResourceAction,
  ResourceListItem,
  ResourceListProps,
  ResourceMenuItem,
  ResourceTimestamp,
};
