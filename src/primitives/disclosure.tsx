import * as React from "react";

import { cn } from "../lib/utils";

const Disclosure = React.forwardRef<
  HTMLDetailsElement,
  React.ComponentProps<"details">
>(({ className, ...props }, ref) => (
  <details
    ref={ref}
    className={cn("group min-w-0 space-y-3", className)}
    {...props}
  />
));
Disclosure.displayName = "Disclosure";

const DisclosureTrigger = React.forwardRef<
  HTMLElement,
  React.ComponentProps<"summary">
>(({ className, children, ...props }, ref) => (
  <summary
    ref={ref}
    className={cn(
      "relative flex min-w-0 cursor-pointer list-none items-center gap-2 touch:tap-target text-2xs font-medium uppercase tracking-[0.09em] text-muted-foreground transition-colors [overflow-wrap:anywhere] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden",
      className,
    )}
    {...props}
  >
    <span aria-hidden="true" className="shrink-0 group-open:rotate-90">
      ▸
    </span>
    {children}
  </summary>
));
DisclosureTrigger.displayName = "DisclosureTrigger";

const DisclosureContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("min-w-0 pt-1", className)} {...props} />
));
DisclosureContent.displayName = "DisclosureContent";

export { Disclosure, DisclosureContent, DisclosureTrigger };
