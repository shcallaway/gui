import * as React from "react";

import { cn } from "../lib/utils";

const SectionDescription = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentProps<"p">
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn(
      "min-w-0 max-w-(--gui-measure-reading) text-sm leading-relaxed text-muted-foreground [overflow-wrap:anywhere]",
      className,
    )}
    {...props}
  />
));
SectionDescription.displayName = "SectionDescription";

export { SectionDescription };
