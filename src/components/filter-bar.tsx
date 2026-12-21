import { Search } from "lucide-react";
import * as React from "react";

import { cn } from "../lib/utils";
import { Input } from "../primitives/input";

interface FilterBarProps extends React.ComponentProps<"div"> {
  /**
   * The search field. Omit it for a bar of filters only. `aria-label` defaults
   * to "Search"; pass `value` and `onChange` to control it.
   */
  search?: Omit<React.ComponentProps<"input">, "size" | "type">;
  /** Result count or the active-filter summary, pushed to the end. */
  trailing?: React.ReactNode;
}

/**
 * The row above a list or table: a search field, then the filters that narrow
 * it (Select, ToggleGroup, Button), then a result count. Stacks on a phone.
 * Search sits immediately above what it searches.
 */
const FilterBar = React.forwardRef<HTMLDivElement, FilterBarProps>(
  ({ className, search, trailing, children, ...props }, ref) => (
    <div
      ref={ref}
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- FilterBar is a div by contract; <search> is not yet in every supported browser
      role="search"
      data-slot="filter-bar"
      className={cn(
        "flex min-w-0 flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center",
        className,
      )}
      {...props}
    >
      {search ? (
        <div
          data-slot="filter-bar-search"
          className={cn(
            "relative min-w-0 sm:flex-1",
            // Search spans the list it searches; beside filters it stops at 30rem.
            children ? "sm:max-w-120 sm:min-w-56" : null,
          )}
        >
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="search"
            aria-label="Search"
            {...search}
            className={cn("pl-8", search.className)}
          />
        </div>
      ) : null}
      {children ? (
        <div
          data-slot="filter-bar-filters"
          className="flex min-w-0 flex-wrap items-center gap-2"
        >
          {children}
        </div>
      ) : null}
      {trailing ? (
        <div
          data-slot="filter-bar-trailing"
          className="min-w-0 text-ui text-muted-foreground tabular-nums sm:ml-auto"
        >
          {trailing}
        </div>
      ) : null}
    </div>
  ),
);
FilterBar.displayName = "FilterBar";

export { FilterBar };
export type { FilterBarProps };
