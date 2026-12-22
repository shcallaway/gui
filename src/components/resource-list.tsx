import { MoreHorizontal } from "lucide-react";
import * as React from "react";

import { hasText } from "../lib/has-text";
import { isPresent } from "../lib/present";
import type { Status } from "../lib/status";
import { BaseButton } from "../primitives/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../primitives/dropdown-menu";
import { ConfirmDialog } from "./confirm-dialog";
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
interface ResourceMenuItem {
  label: string;
  onSelect: () => void;
  confirm?: {
    title: string;
    description?: string;
    confirmLabel?: string;
  };
}

interface ResourceListItem {
  id: string;
  title: string;
  description?: string;
  status?: Status;
  /** A Date, an ISO string or epoch milliseconds; gui formats it. */
  timestamp?: Date | string | number;
  /** Makes the title a link. */
  href?: string;
  to?: string;
  action?: ResourceAction;
  menu?: ResourceMenuItem[];
}

interface ResourceListProps {
  items: ResourceListItem[];
  /** Component that renders links (e.g. React Router's `Link`); defaults to `<a>`. */
  linkAs?: React.ElementType | undefined;
  "aria-label"?: string | undefined;
}

const timestampFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
});

function formatTimestamp(value: Date | string | number): {
  iso: string | undefined;
  text: string;
} {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime()))
    return { iso: undefined, text: String(value) };
  return { iso: date.toISOString(), text: timestampFormat.format(date) };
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

function RowMenu({
  title,
  items,
}: {
  title: string;
  items: ResourceMenuItem[];
}) {
  const [pending, setPending] = React.useState<ResourceMenuItem | null>(null);
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <BaseButton
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`More actions for ${title}`}
          >
            <MoreHorizontal />
          </BaseButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {items.map((item) => (
            <DropdownMenuItem
              key={item.label}
              {...(item.confirm ? { variant: "destructive" as const } : {})}
              onSelect={() => {
                if (item.confirm) setPending(item);
                else item.onSelect();
              }}
            >
              {item.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <ConfirmDialog
        open={pending !== null}
        onOpenChange={(open) => {
          if (!open) setPending(null);
        }}
        title={pending?.confirm?.title ?? ""}
        description={pending?.confirm?.description}
        confirmLabel={
          pending?.confirm?.confirmLabel ?? pending?.label ?? "Confirm"
        }
        destructive
        onConfirm={() => {
          pending?.onSelect();
          setPending(null);
        }}
      />
    </>
  );
}

/**
 * The one list for a page of things (Polaris ResourceList): pass data, gui
 * decides the layout. Each row is a title (a link when it has `href`), one
 * description line, a status and a timestamp, then at most one primary action
 * and an overflow menu. Row destructive actions live in the menu and always
 * confirm (Primer). Rows wrap on a phone and the timestamp format is fixed. It
 * takes no className and no row renderer, so two apps' lists cannot differ.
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
        const stamp = isPresent(item.timestamp)
          ? formatTimestamp(item.timestamp)
          : null;
        const hasActions =
          isPresent(item.action) ||
          (item.menu !== undefined && item.menu.length > 0);
        return (
          <li
            key={item.id}
            data-slot="resource-list-item"
            className="grid min-w-0 gap-x-4 gap-y-3 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
          >
            <div className="min-w-0 space-y-1">
              <div className="text-sm font-medium [overflow-wrap:anywhere]">
                {item.href !== undefined || item.to !== undefined
                  ? renderLink(
                      item,
                      linkAs,
                      "underline-offset-4 hover:underline",
                      item.title,
                    )
                  : item.title}
              </div>
              {hasText(item.description) ? (
                <p className="text-sm text-muted-foreground [overflow-wrap:anywhere]">
                  {item.description}
                </p>
              ) : null}
              {isPresent(item.status) || stamp !== null ? (
                <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground tabular-nums">
                  {isPresent(item.status) ? (
                    <StatusBadge status={item.status} />
                  ) : null}
                  {stamp !== null ? (
                    <time dateTime={stamp.iso}>{stamp.text}</time>
                  ) : null}
                </div>
              ) : null}
            </div>
            {hasActions ? (
              <div className="flex shrink-0 items-center gap-1 sm:justify-end">
                {isPresent(item.action) ? (
                  <RowAction action={item.action} linkAs={linkAs} />
                ) : null}
                {item.menu !== undefined && item.menu.length > 0 ? (
                  <RowMenu title={item.title} items={item.menu} />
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
};
