import * as React from "react";

import { FilterBar } from "../components/filter-bar";
import { Pagination, type PaginationProps } from "../components/pagination";
import {
  ResourceList,
  type ResourceListItem,
} from "../components/resource-list";
import { EmptyState } from "../compositions/empty-state";
import { BaseButton } from "../primitives/button";
import { Select } from "../primitives/select";
import { Tabs, TabsList, TabsTrigger } from "../primitives/tabs";
import { Page, type PageProps } from "./page";

/**
 * - `ready`: the list (and its pagination).
 * - `loading` / `error`: the shared page states.
 * - `empty`: there is nothing to list at all (a first-run state).
 * - `no-results`: there are items, but none match the search or filters.
 */
type ListStatus = "ready" | "loading" | "error" | "empty" | "no-results";

interface ListTabs {
  items: { value: string; label: string }[];
  value: string;
  onValueChange: (value: string) => void;
}

interface ListFilter {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}

interface ListPageProps extends Omit<PageProps, "children" | "status"> {
  items: ResourceListItem[];
  status?: ListStatus;
  /** Views of the same list, as compact tabs above the search. */
  tabs?: ListTabs;
  search?: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
  };
  /** Select filters, after the search field. */
  filters?: ListFilter[];
  /** Result count, at the end of the search row. */
  count?: string;
  /** Component that renders row links (e.g. React Router's `Link`). */
  linkAs?: React.ElementType;
  /** What to say when there is nothing yet; say what to do next. */
  empty?: { title: string; description?: string };
  onClearFilters?: () => void;
  pagination?: PaginationProps;
  "aria-label"?: string;
}

/**
 * The list template (Polaris ResourceList page, shadcn's data-table block):
 * title and description, the page's one primary action, optional tabs, then
 * the search and filters in one fixed spot, one ResourceList and the pager.
 * Apps pass data for every slot; there is no children slot, so lists look the
 * same in every app.
 */
const ListPage = React.forwardRef<HTMLDivElement, ListPageProps>(
  (
    {
      items,
      status = "ready",
      tabs,
      search,
      filters,
      count,
      linkAs,
      empty,
      onClearFilters,
      pagination,
      "aria-label": ariaLabel,
      ...props
    },
    ref,
  ) => {
    const pageStatus =
      status === "loading" || status === "error" ? status : "ready";
    let body: React.ReactNode;
    if (status === "empty") {
      body = (
        <EmptyState
          title={empty?.title ?? "Nothing here yet"}
          description={empty?.description}
        />
      );
    } else if (status === "no-results") {
      body = (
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
    } else {
      body = (
        <ResourceList items={items} linkAs={linkAs} aria-label={ariaLabel} />
      );
    }
    const showControls = status !== "empty";
    return (
      <Page ref={ref} status={pageStatus} {...props}>
        <div data-slot="list" className="flex min-w-0 flex-col gap-4">
          {tabs !== undefined && showControls ? (
            <Tabs value={tabs.value} onValueChange={tabs.onValueChange}>
              <TabsList>
                {tabs.items.map((tab) => (
                  <TabsTrigger key={tab.value} value={tab.value}>
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          ) : null}
          {(search !== undefined || filters !== undefined) && showControls ? (
            <FilterBar
              {...(search !== undefined
                ? {
                    search: {
                      value: search.value,
                      onChange: (event) => {
                        search.onChange(event.target.value);
                      },
                      ...(search.placeholder !== undefined
                        ? { placeholder: search.placeholder }
                        : {}),
                    },
                  }
                : {})}
              {...(count !== undefined ? { trailing: count } : {})}
            >
              {filters?.map((filter) => (
                <Select
                  key={filter.label}
                  aria-label={filter.label}
                  value={filter.value}
                  onChange={(event) => {
                    filter.onChange(event.target.value);
                  }}
                >
                  {filter.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              ))}
            </FilterBar>
          ) : null}
          {body}
          {status === "ready" && pagination ? (
            <Pagination {...pagination} />
          ) : null}
        </div>
      </Page>
    );
  },
);
ListPage.displayName = "ListPage";

export { ListPage };
export type { ListFilter, ListPageProps, ListStatus, ListTabs };
