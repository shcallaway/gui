import * as React from "react";

import { cn } from "../lib/utils";

const Label = React.forwardRef<HTMLLabelElement, React.ComponentProps<"label">>(
  ({ className, ...props }, ref) => (
    // oxlint-disable-next-line jsx-a11y/label-has-associated-control -- generic Label primitive; consumers associate it with htmlFor or by nesting
    <label
      ref={ref}
      className={cn(
        "min-w-0 text-sm font-medium leading-snug text-foreground [overflow-wrap:anywhere] peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className,
      )}
      {...props}
    />
  ),
);
Label.displayName = "Label";

export { Label };
