import * as React from "react";

import type { PlainProps } from "../lib/utils";
import { cn } from "../lib/utils";
/** Responsive vertical rhythm for sections, cards, and page content. */
const Stack = React.forwardRef<
  HTMLDivElement,
  PlainProps<"div"> & { gap?: "sm" | "default" | "lg" }
>(({ gap = "default", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex flex-col",
      gap === "sm" && "gap-2",
      gap === "default" && "gap-4",
      gap === "lg" && "gap-6",
    )}
    {...props}
  />
));
Stack.displayName = "Stack";

/** Wrapping horizontal group for actions, controls, and compact metadata. */
const Inline = React.forwardRef<
  HTMLDivElement,
  PlainProps<"div"> & {
    align?: "start" | "center" | "end";
    justify?: "start" | "between" | "end";
  }
>(({ align = "center", justify = "start", ...props }, ref) => (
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
    )}
    {...props}
  />
));
Inline.displayName = "Inline";

/** A flexible field paired with a fixed action; stacks at narrow widths. */
const ControlGroup = React.forwardRef<HTMLDivElement, PlainProps<"div">>(
  (props, ref) => (
    <div
      ref={ref}
      className={cn(
        "grid min-w-0 grid-cols-1 gap-2 [&>*]:min-w-0 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center",
      )}
      {...props}
    />
  ),
);
ControlGroup.displayName = "ControlGroup";

/** Form layout that stacks on small screens and grows fields on wider screens. */
const FormGrid = React.forwardRef<HTMLFormElement, PlainProps<"form">>(
  (props, ref) => (
    <form
      ref={ref}
      className={cn(
        "grid grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-12",
      )}
      {...props}
    />
  ),
);
FormGrid.displayName = "FormGrid";

const FormGridItem = React.forwardRef<
  HTMLDivElement,
  PlainProps<"div"> & {
    span?: "compact" | "default" | "wide" | "full";
  }
>(({ span = "default", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "min-w-0 sm:col-span-1",
      span === "compact" && "lg:col-span-2",
      span === "default" && "lg:col-span-3",
      span === "wide" && "lg:col-span-5",
      span === "full" && "sm:col-span-2 lg:col-span-12",
    )}
    {...props}
  />
));
FormGridItem.displayName = "FormGridItem";

/** Responsive section toolbar: title/content first, controls second. */
const Toolbar = React.forwardRef<HTMLDivElement, PlainProps<"div">>(
  (props, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex min-w-0 flex-col gap-3 [&>*]:min-w-0 sm:flex-row sm:items-center sm:justify-between",
      )}
      {...props}
    />
  ),
);
Toolbar.displayName = "Toolbar";

/** Bordered toolbar for compact surfaces such as browser popups and panels. */
const CompactToolbar = React.forwardRef<
  HTMLDivElement,
  PlainProps<"div"> & { edge?: "top" | "bottom" }
>(({ edge = "top", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex min-w-0 flex-row items-center justify-between gap-2 px-3 py-2 [&>*]:min-w-0",
      edge === "top" ? "border-b border-border" : "border-t border-border",
    )}
    {...props}
  />
));
CompactToolbar.displayName = "CompactToolbar";

/** Horizontal inset shared by compact-panel states and messages. */
const CompactContent = React.forwardRef<HTMLDivElement, PlainProps<"div">>(
  (props, ref) => <div ref={ref} className={cn("px-3")} {...props} />,
);
CompactContent.displayName = "CompactContent";

/** Scrollable divided list sized for compact panels and browser popups. */
const CompactList = React.forwardRef<HTMLUListElement, PlainProps<"ul">>(
  (props, ref) => (
    <ul
      ref={ref}
      className={cn("max-h-[400px] divide-y divide-border/50 overflow-y-auto")}
      {...props}
    />
  ),
);
CompactList.displayName = "CompactList";

export {
  CompactContent,
  CompactList,
  CompactToolbar,
  ControlGroup,
  FormGrid,
  FormGridItem,
  Inline,
  Stack,
  Toolbar,
};
