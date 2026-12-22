import * as React from "react";

import { hasNode } from "../lib/present";
import type { PlainProps } from "../lib/utils";
import { cn } from "../lib/utils";

/**
 * Inline validation/error text for a form control. Renders nothing when empty,
 * so it's safe to leave mounted: `<FieldError>{error}</FieldError>`.
 */
const FieldError = React.forwardRef<HTMLParagraphElement, PlainProps<"p">>(
  ({ children, ...props }, ref) => {
    if (!hasNode(children)) return null;
    return (
      <p
        ref={ref}
        role="alert"
        className={cn("text-xs text-destructive [overflow-wrap:anywhere]")}
        {...props}
      >
        {children}
      </p>
    );
  },
);
FieldError.displayName = "FieldError";

export { FieldError };
