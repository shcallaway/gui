import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { cva } from "class-variance-authority";

import { cn } from "../lib/utils";

const listRowVariants = cva(
  "group grid min-h-8 min-w-0 gap-x-3 gap-y-1.5 rounded-md px-4 py-1.5 text-ui transition-colors duration-fast sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center",
  {
    variants: {
      interactive: { true: "hover:bg-muted", false: "" },
      // The tint alone is one 2% step above hover; the leading bar is what
      // tells the current row from a hovered one.
      active: {
        true: "bg-accent shadow-[inset_2px_0_0_0_var(--primary)] hover:bg-accent",
        false: "",
      },
    },
    defaultVariants: { interactive: true, active: false },
  },
);

/**
 * One outlined group of house ListRows. Rows are separated by space and a
 * hover tint, not rules; `divided` opts a dense list back into row rules.
 */
const DataList = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<"ul"> & { divided?: boolean }
>(({ className, divided = false, ...props }, ref) => (
  <ul
    ref={ref}
    data-slot="data-list"
    data-divided={divided || undefined}
    className={cn(
      "min-w-0 overflow-hidden rounded-lg border border-border bg-card",
      divided
        ? "divide-y divide-border-subtle [&>li>.group]:rounded-none"
        : "flex flex-col gap-0.5 p-1 [&>li>.group]:px-3",
      className,
    )}
    {...props}
  />
));
DataList.displayName = "DataList";

const DataListItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<"li">
>(({ className, ...props }, ref) => (
  <li ref={ref} className={cn("min-w-0", className)} {...props} />
));
DataListItem.displayName = "DataListItem";

/**
 * The house list row: dense (~32px single-line), quiet at rest, muted
 * highlight on hover.
 * Pair with `divide-y divide-border` on the parent list; pass `-mx-4` via
 * className when the row should bleed past its container's padding so the
 * hover highlight is wider than the content.
 */
const ListRow = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    /** Muted highlight on hover. Turn off for rows that do nothing on click. */
    interactive?: boolean;
    /** The current row: one step above the hover tint. */
    active?: boolean;
    /** Render the row as its child, e.g. `<a href>` or a router `Link`, so the whole row is the link. */
    asChild?: boolean;
  }
>(({ className, interactive, active, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      ref={ref}
      data-slot="list-row"
      data-state={active ? "active" : undefined}
      className={cn(
        listRowVariants({ interactive, active }),
        asChild &&
          "text-foreground no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
        className,
      )}
      {...props}
    />
  );
});
ListRow.displayName = "ListRow";

const ListRowContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="list-row-content"
    className={cn("min-w-0", className)}
    {...props}
  />
));
ListRowContent.displayName = "ListRowContent";

const ListRowTitle = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="list-row-title"
    className={cn(
      "flex min-w-0 flex-wrap items-baseline gap-2 [overflow-wrap:anywhere]",
      className,
    )}
    {...props}
  />
));
ListRowTitle.displayName = "ListRowTitle";

/** The row's one line of description, under its title. */
const ListRowDescription = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="list-row-description"
    className={cn(
      "mt-0.5 min-w-0 text-muted-foreground [overflow-wrap:anywhere]",
      className,
    )}
    {...props}
  />
));
ListRowDescription.displayName = "ListRowDescription";

const ListRowMeta = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="list-row-meta"
    className={cn(
      "mt-0.5 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground tabular-nums [overflow-wrap:anywhere]",
      className,
    )}
    {...props}
  />
));
ListRowMeta.displayName = "ListRowMeta";

const ListRowActions = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="list-row-actions"
    className={cn(
      "flex flex-wrap items-center gap-1 sm:justify-end",
      className,
    )}
    {...props}
  />
));
ListRowActions.displayName = "ListRowActions";

export {
  DataList,
  DataListItem,
  ListRow,
  ListRowActions,
  ListRowContent,
  ListRowDescription,
  ListRowMeta,
  ListRowTitle,
  listRowVariants,
};
