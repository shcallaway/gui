import type { PlainProps } from "../lib/utils";
import { cva } from "class-variance-authority";
import * as React from "react";

import { isPresent } from "../lib/present";
import type { Status } from "../lib/status";
import { cn } from "../lib/utils";

const statusDotVariants = cva("inline-block size-2 shrink-0 rounded-full", {
  variants: {
    status: {
      // A faint same-hue halo keeps tiny dots legible on dark surfaces.
      ok: "bg-success ring-2 ring-success/15",
      attention: "bg-warning ring-2 ring-warning/15",
      failing: "bg-destructive ring-2 ring-destructive/15",
      pending: "bg-info ring-2 ring-info/15",
      off: "bg-muted-foreground/50",
    },
  },
});

interface StatusDotProps extends Omit<
  PlainProps<"span">,
  "className" | "style"
> {
  /** The shared status set; the same keys as StatusBadge. */
  status: Status;
}

/**
 * Small coloured dot for a status, with an optional inline label. Without
 * children the dot is decorative and the caller owns the accessible text.
 */
const StatusDot = React.forwardRef<HTMLSpanElement, StatusDotProps>(
  ({ status, children, ...props }, ref) => {
    const dotClassName = cn(statusDotVariants({ status }));
    if (!isPresent(children)) {
      return (
        <span
          ref={ref}
          aria-hidden="true"
          data-slot="status-dot"
          data-status={status}
          className={dotClassName}
          {...props}
        />
      );
    }
    return (
      <span
        ref={ref}
        data-slot="status-dot-group"
        data-status={status}
        className="inline-flex min-w-0 items-center gap-2 text-ui [overflow-wrap:anywhere]"
        {...props}
      >
        <span aria-hidden="true" className={dotClassName} />
        {children}
      </span>
    );
  },
);
StatusDot.displayName = "StatusDot";

export { StatusDot };
export type { StatusDotProps };
