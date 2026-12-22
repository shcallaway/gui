import { ChevronRight } from "lucide-react";
import * as React from "react";

import type { PlainProps } from "../lib/utils";
import { cn } from "../lib/utils";

const Breadcrumbs = React.forwardRef<HTMLElement, PlainProps<"nav">>(
  (props, ref) => (
    <nav
      ref={ref}
      aria-label="Breadcrumb"
      className={cn("min-w-0")}
      {...props}
    />
  ),
);
Breadcrumbs.displayName = "Breadcrumbs";

const BreadcrumbList = React.forwardRef<HTMLOListElement, PlainProps<"ol">>(
  (props, ref) => (
    <ol
      ref={ref}
      className={cn(
        "flex min-w-0 items-center gap-1 overflow-x-auto whitespace-nowrap text-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
      )}
      {...props}
    />
  ),
);
BreadcrumbList.displayName = "BreadcrumbList";

const BreadcrumbItem = React.forwardRef<HTMLLIElement, PlainProps<"li">>(
  (props, ref) => (
    <li
      ref={ref}
      className={cn("flex min-w-0 items-center gap-1 not-last:shrink-0")}
      {...props}
    />
  ),
);
BreadcrumbItem.displayName = "BreadcrumbItem";

const BreadcrumbSeparator = () => (
  <ChevronRight
    aria-hidden="true"
    className={cn("size-3.5 shrink-0 text-muted-foreground")}
  />
);

const BreadcrumbCurrent = React.forwardRef<HTMLSpanElement, PlainProps<"span">>(
  (props, ref) => (
    <span
      ref={ref}
      aria-current="page"
      className={cn("truncate font-medium text-foreground")}
      {...props}
    />
  ),
);
BreadcrumbCurrent.displayName = "BreadcrumbCurrent";

export {
  BreadcrumbCurrent,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
  Breadcrumbs,
};
