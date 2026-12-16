import * as React from "react";

import { EmptyState } from "../compositions/empty-state";
import { Button } from "../primitives/button";
import { AppPage, type AppPageProps } from "./app-page";

/**
 * - `ready`: the list (and its pagination).
 * - `loading` / `error`: the shared page states.
 * - `empty`: there is nothing to list at all (a first-run state).
 * - `no-results`: there are items, but none match the search or filters.
 */
type EntityListStatus = "ready" | "loading" | "error" | "empty" | "no-results";

interface EntityListPageProps extends Omit<AppPageProps, "status"> {
  status?: EntityListStatus;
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
 * The entity list template: header, the filter bar, then one flat list (a
 * Table, or DataList rows), then the pager. Search and filters never move
 * when the results change; only the area under them does.
 */
const EntityListPage = React.forwardRef<HTMLElement, EntityListPageProps>(
  (
    {
      status = "ready",
      filters,
      emptyState,
      noResultsState,
      onClearFilters,
      pagination,
      layout = "default",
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
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={onClearFilters}
              >
                Clear filters
              </Button>
            ) : undefined
          }
        />
      );
    }
    return (
      <AppPage ref={ref} layout={layout} status={pageStatus} {...props}>
        {/* The filter bar and the list are one region, so the page rhythm
            does not put a section gap between a search and what it searches. */}
        <div data-slot="entity-list" className="flex min-w-0 flex-col gap-4">
          {filters && status !== "empty" ? filters : null}
          {body}
          {status === "ready" ? pagination : null}
        </div>
      </AppPage>
    );
  },
);
EntityListPage.displayName = "EntityListPage";

export { EntityListPage };
export type { EntityListPageProps, EntityListStatus };
