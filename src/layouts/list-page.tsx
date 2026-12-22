import * as React from "react";

import { EmptyState } from "../compositions/empty-state";
import { hasNode } from "../lib/present";
import { BaseButton } from "../primitives/button";
import { Page, type PageProps } from "./page";

/**
 * - `ready`: the list (and its pagination).
 * - `loading` / `error`: the shared page states.
 * - `empty`: there is nothing to list at all (a first-run state).
 * - `no-results`: there are items, but none match the search or filters.
 */
type ListStatus = "ready" | "loading" | "error" | "empty" | "no-results";

interface ListPageProps extends Omit<PageProps, "status"> {
  status?: ListStatus;
  /** The FilterBar (search, then filters, then the count). Stays put while results change. */
  filters?: React.ReactNode;
  /** Replaces the default empty state; say what to do next, not "No data". */
  emptyState?: React.ReactNode;
  /** Replaces the default "Nothing matches" state. */
  noResultsState?: React.ReactNode;
  /** Adds a Clear filters action to the default no-results state. */
  onClearFilters?: () => void;
  /** The Pagination under a ready list. */
  pagination?: React.ReactNode;
}

/**
 * The list template (shadcn's data-table block): header, the filter bar, one
 * flat list (a Table or DataList rows), then the pager. Search and filters
 * never move when the results change; only the area under them does.
 */
const ListPage = React.forwardRef<HTMLDivElement, ListPageProps>(
  (
    {
      status = "ready",
      filters,
      emptyState,
      noResultsState,
      onClearFilters,
      pagination,
      children,
      ...props
    },
    ref,
  ) => {
    const pageStatus =
      status === "loading" || status === "error" ? status : "ready";
    let body: React.ReactNode = children;
    if (status === "empty") {
      body = emptyState ?? <EmptyState title="Nothing here yet" />;
    } else if (status === "no-results") {
      body = noResultsState ?? (
        <EmptyState
          title="Nothing matches"
          actions={
            onClearFilters ? (
              <BaseButton
                type="button"
                size="sm"
                variant="outline"
                onClick={onClearFilters}
              >
                Clear filters
              </BaseButton>
            ) : undefined
          }
        />
      );
    }
    return (
      <Page ref={ref} status={pageStatus} {...props}>
        <div data-slot="list" className="flex min-w-0 flex-col gap-4">
          {hasNode(filters) && status !== "empty" ? filters : null}
          {body}
          {status === "ready" ? pagination : null}
        </div>
      </Page>
    );
  },
);
ListPage.displayName = "ListPage";

export { ListPage };
export type { ListPageProps, ListStatus };
