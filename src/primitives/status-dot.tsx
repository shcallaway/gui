import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import type { Tone } from "../lib/tone";
import { isPresent } from "../lib/present";
import { cn } from "../lib/utils";

const statusDotVariants = cva("inline-block size-2 shrink-0 rounded-full", {
  variants: {
    tone: {
      // A faint same-hue halo keeps tiny dots legible on dark surfaces.
      success: "bg-success ring-2 ring-success/15",
      warning: "bg-warning ring-2 ring-warning/15",
      danger: "bg-destructive ring-2 ring-destructive/15",
      info: "bg-info ring-2 ring-info/15",
      neutral: "bg-muted-foreground/50",
    },
  },
  defaultVariants: {
    tone: "neutral",
  },
});

interface StatusDotProps
  extends
    React.ComponentProps<"span">,
    Omit<VariantProps<typeof statusDotVariants>, "tone"> {
  /** Shared status tone. */
  tone?: Tone;
  /** Pulse the dot while a state is settling (e.g. "starting…"). */
  pulse?: boolean;
}

/**
 * Small colored dot for connection/health state. With children it renders an
 * inline dot + label pair; without, the dot is decorative and the caller owns
 * the accessible text.
 */
const StatusDot = React.forwardRef<HTMLSpanElement, StatusDotProps>(
  ({ className, tone, pulse = false, children, ...props }, ref) => {
    const dotClassName = cn(
      statusDotVariants({ tone }),
      pulse && "motion-safe:animate-pulse",
    );
    if (!isPresent(children)) {
      return (
        <span
          ref={ref}
          aria-hidden="true"
          data-slot="status-dot"
          data-tone={tone}
          className={cn(dotClassName, className)}
          {...props}
        />
      );
    }
    return (
      <span
        ref={ref}
        data-slot="status-dot-group"
        data-tone={tone}
        className={cn(
          "inline-flex min-w-0 items-center gap-2 text-ui [overflow-wrap:anywhere]",
          className,
        )}
        {...props}
      >
        <span aria-hidden="true" className={dotClassName} />
        {children}
      </span>
    );
  },
);
StatusDot.displayName = "StatusDot";

export { StatusDot, statusDotVariants };
export type { StatusDotProps };
