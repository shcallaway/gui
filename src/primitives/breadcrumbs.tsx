import * as React from "react";
import { ChevronRight } from "lucide-react";

import { cn } from "../lib/utils";

const Breadcrumbs = React.forwardRef<HTMLElement, React.ComponentProps<"nav">>(
  ({ className, ...props }, ref) => (
    <nav
      ref={ref}
      aria-label="Breadcrumb"
      className={cn("min-w-0", className)}
      {...props}
    />
  ),
);
Breadcrumbs.displayName = "Breadcrumbs";

const BreadcrumbList = React.forwardRef<
  HTMLOListElement,
  React.ComponentProps<"ol">
>(({ className, ...props }, ref) => (
  <ol
    ref={ref}
    className={cn(
      "flex min-w-0 items-center gap-1 overflow-x-auto whitespace-nowrap text-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
      className,
    )}
    {...props}
  />
));
BreadcrumbList.displayName = "BreadcrumbList";

const BreadcrumbItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<"li">
>(({ className, ...props }, ref) => (
  <li
    ref={ref}
    className={cn("flex min-w-0 items-center gap-1", className)}
    {...props}
  />
));
BreadcrumbItem.displayName = "BreadcrumbItem";

const BreadcrumbSeparator = ({ className }: { className?: string }) => (
  <ChevronRight
    aria-hidden="true"
    className={cn("size-3.5 shrink-0 text-muted-foreground", className)}
  />
);

const BreadcrumbCurrent = React.forwardRef<
  HTMLSpanElement,
  React.ComponentProps<"span">
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    aria-current="page"
    className={cn("truncate font-medium text-foreground", className)}
    {...props}
  />
));
BreadcrumbCurrent.displayName = "BreadcrumbCurrent";

export {
  BreadcrumbCurrent,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
  Breadcrumbs,
};
