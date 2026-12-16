import * as React from "react";

import { cn } from "../lib/utils";
import { pageLayoutClasses, pageSizeClasses } from "./page";
import type { PageLayout, PageSize } from "./page";

/** Footer aligned to the same approved width presets as Page. */
const AppFooter = React.forwardRef<
  HTMLElement,
  React.ComponentProps<"footer"> & { layout?: PageLayout; size?: PageSize }
>(({ className, layout = "canvas", size, ...props }, ref) => (
  <footer
    ref={ref}
    data-layout={layout}
    className={cn(
      "gui-page-aligned px-4 py-8 text-xs text-muted-foreground sm:px-6",
      size ? pageSizeClasses[size] : pageLayoutClasses[layout],
      className,
    )}
    {...props}
  />
));
AppFooter.displayName = "AppFooter";

/** Responsive vertical rhythm for sections, cards, and page content. */
const Stack = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & { gap?: "sm" | "default" | "lg" }
>(({ className, gap = "default", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex flex-col",
      gap === "sm" && "gap-2",
      gap === "default" && "gap-4",
      gap === "lg" && "gap-6",
      className,
    )}
    {...props}
  />
));
Stack.displayName = "Stack";

/** Wrapping horizontal group for actions, controls, and compact metadata. */
const Inline = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    align?: "start" | "center" | "end";
    justify?: "start" | "between" | "end";
  }
>(({ className, align = "center", justify = "start", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex flex-wrap gap-2",
      align === "start" && "items-start",
      align === "center" && "items-center",
      align === "end" && "items-end",
      justify === "start" && "justify-start",
      justify === "between" && "justify-between",
      justify === "end" && "justify-end",
      className,
    )}
    {...props}
  />
));
Inline.displayName = "Inline";

/** A flexible field paired with a fixed action; stacks at narrow widths. */
const ControlGroup = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "grid min-w-0 grid-cols-1 gap-2 [&>*]:min-w-0 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center",
      className,
    )}
    {...props}
  />
));
ControlGroup.displayName = "ControlGroup";

/** Form layout that stacks on small screens and grows fields on wider screens. */
const FormGrid = React.forwardRef<
  HTMLFormElement,
  React.ComponentProps<"form">
>(({ className, ...props }, ref) => (
  <form
    ref={ref}
    className={cn(
      "grid grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-12",
      className,
    )}
    {...props}
  />
));
FormGrid.displayName = "FormGrid";

const FormGridItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    span?: "compact" | "default" | "wide" | "full";
  }
>(({ className, span = "default", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "min-w-0 sm:col-span-1",
      span === "compact" && "lg:col-span-2",
      span === "default" && "lg:col-span-3",
      span === "wide" && "lg:col-span-5",
      span === "full" && "sm:col-span-2 lg:col-span-12",
      className,
    )}
    {...props}
  />
));
FormGridItem.displayName = "FormGridItem";

/**
 * Button row inside a FormGrid. `alignFrom` offsets the actions by the shared
 * field-label height so buttons line up with controls when they share a row.
 */
const FormGridActions = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & { alignFrom?: "sm" | "lg" }
>(({ className, alignFrom, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex min-h-8 flex-wrap items-center gap-2 sm:col-span-2 lg:col-span-2",
      alignFrom === "sm" && "sm:pt-[22px]",
      alignFrom === "lg" && "lg:pt-[22px]",
      className,
    )}
    {...props}
  />
));
FormGridActions.displayName = "FormGridActions";

/** Responsive section toolbar: title/content first, controls second. */
const Toolbar = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex min-w-0 flex-col gap-3 [&>*]:min-w-0 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
      {...props}
    />
  ),
);
Toolbar.displayName = "Toolbar";

/** Bordered toolbar for compact surfaces such as browser popups and panels. */
const CompactToolbar = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & { edge?: "top" | "bottom" }
>(({ className, edge = "top", ...props }, ref) => (
  <Toolbar
    ref={ref}
    className={cn(
      "flex-row items-center justify-between gap-2 px-3 py-2",
      edge === "top" ? "border-b border-border" : "border-t border-border",
      className,
    )}
    {...props}
  />
));
CompactToolbar.displayName = "CompactToolbar";

/** Horizontal inset shared by compact-panel states and messages. */
const CompactContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("px-3", className)} {...props} />
));
CompactContent.displayName = "CompactContent";

/** Scrollable divided list sized for compact panels and browser popups. */
const CompactList = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<"ul">
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    className={cn(
      "max-h-[400px] divide-y divide-border/50 overflow-y-auto",
      className,
    )}
    {...props}
  />
));
CompactList.displayName = "CompactList";

export {
  AppFooter,
  CompactContent,
  CompactList,
  CompactToolbar,
  ControlGroup,
  FormGrid,
  FormGridActions,
  FormGridItem,
  Inline,
  Stack,
  Toolbar,
};
