import * as React from "react";

import type { PlainProps } from "../lib/utils";
import { cn } from "../lib/utils";

export interface SeparatorProps extends PlainProps<"div"> {
  orientation?: "horizontal" | "vertical";
}

const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  ({ orientation = "horizontal", ...props }, ref) => (
    <div
      ref={ref}
      role="separator"
      aria-orientation={orientation}
      className={cn(
        "shrink-0 bg-border",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
      )}
      {...props}
    />
  ),
);
Separator.displayName = "Separator";

export { Separator };
