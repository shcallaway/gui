import { ChevronRight } from "lucide-react";
import * as React from "react";

import { hasText } from "../lib/has-text";
import { isPresent } from "../lib/present";
import type { StatusValue } from "../lib/status";
import { formatTimestamp } from "../lib/time";
import { Badge } from "../primitives/badge";
import { BaseButton } from "../primitives/button";
import { Switch } from "../primitives/switch";
import { MetaLine } from "./meta-line";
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

/** A row's one on/off setting, applied at once (Primer ToggleSwitch). */
interface ResourceToggle {
  /** The setting's name, read by screen readers. Name it once for sighted people in the page description or list header, not on every row. */
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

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
  /** Shown inline after the title. */
  status?: StatusValue;
  /** A short neutral tag after the title ("This browser"); never a status. */
  badge?: string;
  /**
   * Short secondary facts ("OAuth", "12 operations", "alice"), joined with the
   * dates by "·" on one meta line. Long text and errors do not belong in a
   * row: put them on the thing's detail.
   */
  meta?: string[];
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
  /**
   * A setting the row turns on or off: a labelled Switch, trailing and the
   * same on every row of the list. Use it instead of an action button plus a
   * "…" menu when the row is a thing with an on/off state.
   */
  toggle?: ResourceToggle;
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
  // An external `href` is a plain anchor even when `linkAs` is a router Link.
  if (linkAs === undefined || target.to === undefined)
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
  return item.title;
}

/**
 * The one list for a page of things (Polaris ResourceList): pass data, gui
 * decides the layout. Each row is a title with its status beside it, one
 * truncated description line and one meta line (facts and dates joined by
 * "·"), with trailing actions at every width. A row either opens something
 * (it has `href`, `to` or `onOpen`, so it always has a chevron) or it is
 * static (it never has one); gui decides from the data, so rows in one list
 * never differ. A row that opens something is a whole-row link, a row with a real action
 * has one outline button, and extra or destructive actions live in the "…"
 * menu and always confirm (Primer). Dates are data (Date or ISO), formatted
 * here. Inside a `DetailSheet` the list is flat (no border or card around it). It takes no className and no row renderer, so two apps' lists cannot differ.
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
      className="grid min-w-0 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card in-data-[slot=detail-sheet-body]:rounded-none in-data-[slot=detail-sheet-body]:border-0 in-data-[slot=detail-sheet-body]:bg-transparent"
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
            className="relative grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 px-4 py-2 in-data-[slot=detail-sheet-body]:px-0"
          >
            <div className="min-w-0 space-y-1">
              <div className="flex min-w-0 items-center gap-2">
                <div className="min-w-0 truncate text-sm font-medium">
                  <RowTitle item={item} linkAs={linkAs} />
                </div>
                {hasText(item.badge) ? <Badge>{item.badge}</Badge> : null}
                {isPresent(item.status) ? (
                  <StatusBadge status={item.status} />
                ) : null}
              </div>
              {hasText(item.description) ? (
                <p className="truncate text-sm text-muted-foreground">
                  {item.description}
                </p>
              ) : null}
              <MetaLine
                items={[
                  ...(item.meta ?? []),
                  ...stamps.map((stamp) => (
                    <span
                      key={`${stamp.label ?? ""}${stamp.iso ?? stamp.text}`}
                    >
                      {hasText(stamp.label) ? `${stamp.label} ` : ""}
                      <time dateTime={stamp.iso} title={stamp.full}>
                        {stamp.text}
                      </time>
                    </span>
                  )),
                ]}
              />
            </div>
            {isPresent(item.action) ||
            isPresent(item.toggle) ||
            hasMenu ||
            navigable ? (
              <div className="relative z-10 flex shrink-0 items-center gap-1">
                {isPresent(item.action) ? (
                  <RowAction action={item.action} linkAs={linkAs} />
                ) : null}
                {isPresent(item.toggle) ? (
                  <label className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="sr-only">{item.toggle.label}</span>
                    <Switch
                      checked={item.toggle.checked}
                      disabled={item.toggle.disabled === true}
                      onCheckedChange={item.toggle.onChange}
                    />
                  </label>
                ) : null}
                {hasMenu ? (
                  <OverflowMenu label={item.title} items={item.menu ?? []} />
                ) : null}
                {navigable ? (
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
  ResourceToggle,
};
