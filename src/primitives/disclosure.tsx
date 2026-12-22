import { ChevronRight } from "lucide-react";
import * as React from "react";

import type { PlainProps } from "../lib/utils";
import { cn } from "../lib/utils";

const Disclosure = React.forwardRef<HTMLDetailsElement, PlainProps<"details">>(
  (props, ref) => (
    <details ref={ref} className={cn("group min-w-0 space-y-3")} {...props} />
  ),
);
Disclosure.displayName = "Disclosure";

const DisclosureTrigger = React.forwardRef<HTMLElement, PlainProps<"summary">>(
  ({ children, ...props }, ref) => (
    <summary
      ref={ref}
      className={cn(
        "relative flex min-w-0 cursor-pointer list-none items-center gap-2 touch:tap-target text-sm font-medium text-foreground transition-colors [overflow-wrap:anywhere] hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden",
      )}
      {...props}
    >
      <ChevronRight
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-90"
      />
      {children}
    </summary>
  ),
);
DisclosureTrigger.displayName = "DisclosureTrigger";

const DisclosureContent = React.forwardRef<HTMLDivElement, PlainProps<"div">>(
  (props, ref) => <div ref={ref} className={cn("min-w-0 pt-1")} {...props} />,
);
DisclosureContent.displayName = "DisclosureContent";

export { Disclosure, DisclosureContent, DisclosureTrigger };
