import type { PlainProps } from "../lib/utils";
import * as React from "react";

import { cn } from "../lib/utils";

const Label = React.forwardRef<HTMLLabelElement, PlainProps<"label">>(
  ({ htmlFor, ...props }, ref) => (
    <label
      ref={ref}
      htmlFor={htmlFor}
      className={cn(
        "min-w-0 text-sm font-medium leading-snug text-foreground [overflow-wrap:anywhere] peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
      )}
      {...props}
    />
  ),
);
Label.displayName = "Label";

export { Label };
