import { ChevronRight } from "lucide-react";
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
      "relative flex min-w-0 cursor-pointer list-none items-center gap-2 touch:tap-target text-sm font-medium text-foreground transition-colors [overflow-wrap:anywhere] hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden",
      className,
    )}
    {...props}
  >
    <ChevronRight
      aria-hidden="true"
      className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-90"
    />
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
