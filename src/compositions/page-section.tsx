import * as React from "react";

import { cn } from "../lib/utils";

const PageSection = React.forwardRef<
  HTMLElement,
  React.ComponentProps<"section">
>(({ className, ...props }, ref) => (
  <section
    ref={ref}
    data-slot="page-section"
    className={cn("min-w-0 space-y-3", className)}
    {...props}
  />
));
PageSection.displayName = "PageSection";

export { PageSection };
