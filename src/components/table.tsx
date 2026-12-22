import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import * as React from "react";

import { cn } from "../lib/utils";

export interface TableProps extends React.ComponentProps<"table"> {
  /**
   * Pin the header row while the body scrolls. Give the scroll container a
   * height via `containerClassName` (e.g. `max-h-80`). The header paints
   * `--table-header-bg` (defaults to the page background) so set
   * `[--table-header-bg:var(--card)]` when the table sits on a Card.
   */
  stickyHeader?: boolean;
  /** Classes for the scroll container that wraps the `<table>`. */
  containerClassName?: string;
}

const Table = React.forwardRef<HTMLTableElement, TableProps>(
  ({ className, stickyHeader = false, containerClassName, ...props }, ref) => (
    <div
      className={cn("relative w-full overflow-auto", containerClassName)}
      data-sticky-header={stickyHeader ? "" : undefined}
    >
      <table
        ref={ref}
        className={cn(
          "w-full caption-bottom border-collapse text-ui tabular-nums",
          stickyHeader &&
            "[&_thead_th]:sticky [&_thead_th]:top-0 [&_thead_th]:z-10 [&_thead_th]:bg-(--table-header-bg,var(--background)) [&_thead_th]:shadow-[inset_0_-1px_0_0_var(--border)]",
          className,
        )}
        {...props}
      />
    </div>
  ),
);
Table.displayName = "Table";

const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.ComponentProps<"thead">
>(({ className, ...props }, ref) => (
  <thead
    ref={ref}
    className={cn(
      "[&_tr]:border-t-0 [&_tr]:border-b [&_tr]:border-border [&_tr]:hover:bg-transparent",
      className,
    )}
    {...props}
  />
));
TableHeader.displayName = "TableHeader";

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.ComponentProps<"tbody">
>(({ className, ...props }, ref) => (
  <tbody
    ref={ref}
    className={cn("[&_tr:first-child]:border-t-0", className)}
    {...props}
  />
));
TableBody.displayName = "TableBody";

const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.ComponentProps<"tfoot">
>(({ className, ...props }, ref) => (
  <tfoot
    ref={ref}
    className={cn(
      "border-t border-border font-medium [&_tr]:hover:bg-transparent",
      className,
    )}
    {...props}
  />
));
TableFooter.displayName = "TableFooter";

export interface TableRowProps extends React.ComponentProps<"tr"> {
  /** Highlight the row as selected (sets `data-state="selected"`). */
  selected?: boolean;
}

/** Dense 32px row with a faint divider and a quiet hover highlight. */
const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(
  ({ className, selected, ...props }, ref) => (
    <tr
      ref={ref}
      data-state={selected === true ? "selected" : undefined}
      className={cn(
        "border-t border-border-subtle transition-colors duration-fast hover:bg-muted data-[state=selected]:bg-accent data-[state=selected]:bg-primary/[0.08] data-[state=selected]:hover:bg-primary/[0.12]",
        className,
      )}
      {...props}
    />
  ),
);
TableRow.displayName = "TableRow";

type NumericProp = {
  /** Right-align with tabular numerals for number columns. */
  numeric?: boolean;
  /** Narrow leading column sized for a row-selection Checkbox. */
  checkbox?: boolean;
};

const checkboxColumn = "w-8 min-w-8 pr-0 [&>[role=checkbox]]:align-middle";

export type TableSortDirection = "asc" | "desc" | "none";

export interface TableHeadProps
  extends React.ComponentProps<"th">, NumericProp {
  /**
   * Current sort direction for this column. Passing `sort` or `onSort`
   * renders the label as a button with a direction affordance and sets
   * `aria-sort` on the header cell.
   */
  sort?: TableSortDirection;
  /** Called when the sortable header is activated. */
  onSort?: () => void;
}

const SORT_ARIA = {
  asc: "ascending",
  desc: "descending",
  none: "none",
} as const;

const SORT_ICONS = {
  asc: ArrowUp,
  desc: ArrowDown,
  none: ChevronsUpDown,
} as const;

const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(
  (
    {
      className,
      numeric = false,
      checkbox = false,
      sort,
      onSort,
      children,
      ...props
    },
    ref,
  ) => {
    const sortable = sort !== undefined || onSort !== undefined;
    const direction = sort ?? "none";
    const SortIcon = SORT_ICONS[direction];
    return (
      <th
        ref={ref}
        scope="col"
        aria-sort={sortable ? SORT_ARIA[direction] : undefined}
        className={cn(
          "h-8 px-2 text-left align-middle text-xs font-medium whitespace-nowrap text-muted-foreground first:pl-0 last:pr-0",
          numeric && "text-right tabular-nums",
          checkbox && checkboxColumn,
          className,
        )}
        {...props}
      >
        {sortable ? (
          <button
            type="button"
            onClick={onSort}
            className={cn(
              "group/sort relative inline-flex h-6 touch:tap-target-y items-center gap-1 rounded-[4px] font-medium transition-colors duration-fast hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              numeric && "flex-row-reverse",
              direction !== "none" && "text-foreground",
            )}
          >
            {children}
            <SortIcon
              aria-hidden="true"
              className={cn(
                "size-3 shrink-0",
                direction === "none" &&
                  "opacity-0 group-hover/sort:opacity-60 group-focus-visible/sort:opacity-60",
              )}
            />
          </button>
        ) : (
          children
        )}
      </th>
    );
  },
);
TableHead.displayName = "TableHead";

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.ComponentProps<"td"> & NumericProp
>(({ className, numeric = false, checkbox = false, ...props }, ref) => (
  <td
    ref={ref}
    className={cn(
      "h-8 px-2 py-1.5 align-middle first:pl-0 last:pr-0",
      numeric && "text-right tabular-nums",
      checkbox && checkboxColumn,
      className,
    )}
    {...props}
  />
));
TableCell.displayName = "TableCell";

const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.ComponentProps<"caption">
>(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    className={cn("mt-2 text-xs text-muted-foreground", className)}
    {...props}
  />
));
TableCaption.displayName = "TableCaption";

export interface TableSkeletonRowsProps {
  /** Number of placeholder rows. */
  rows?: number;
  /** Number of cells per row — match the header. */
  columns: number;
}

const SKELETON_WIDTHS = ["w-24", "w-16", "w-20", "w-12", "w-28", "w-14"];

/**
 * Placeholder rows that keep the table's 32px rhythm while data loads.
 * Render inside `TableBody` (set `aria-busy` on it while loading).
 */
const TableSkeletonRows = ({ rows = 3, columns }: TableSkeletonRowsProps) => (
  <>
    {Array.from({ length: rows }, (_row, r) => (
      <TableRow key={r} aria-hidden="true" className="hover:bg-transparent">
        {Array.from({ length: columns }, (_column, c) => (
          <TableCell key={c}>
            <div
              data-slot="skeleton"
              className={cn(
                "animate-pulse rounded-md bg-muted",
                "h-3 max-w-full rounded-[4px]",
                SKELETON_WIDTHS[(r + c * 2) % SKELETON_WIDTHS.length],
                c > 0 && c === columns - 1 && "ml-auto w-10",
              )}
            />
          </TableCell>
        ))}
      </TableRow>
    ))}
  </>
);
TableSkeletonRows.displayName = "TableSkeletonRows";

export {
  Table,
  TableSkeletonRows,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
};
