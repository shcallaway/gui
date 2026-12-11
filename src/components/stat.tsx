import * as React from "react";

import { cn } from "../lib/utils";

const StatGrid = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & { columns?: 2 | 3 | 4 }
>(({ className, columns = 3, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "grid grid-cols-1 gap-3 sm:grid-cols-2",
      columns === 3 && "lg:grid-cols-3",
      columns === 4 && "lg:grid-cols-4",
      className,
    )}
    {...props}
  />
));
StatGrid.displayName = "StatGrid";

const Stat = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-lg border border-border bg-card px-4 py-3 shadow-raised",
        className,
      )}
      {...props}
    />
  ),
);
Stat.displayName = "Stat";

/**
 * Headline number for a Stat. Set in the house sans with tabular numerals so
 * a row of stats aligns digit-for-digit; pass `mono` for the code-face look.
 */
const StatValue = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & { mono?: boolean }
>(({ className, mono = false, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "text-2xl leading-8 font-semibold tabular-nums",
      mono ? "font-mono tracking-tight" : "font-sans tracking-[-0.02em]",
      className,
    )}
    {...props}
  />
));
StatValue.displayName = "StatValue";

const StatLabel = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "mt-0.5 text-xs font-medium text-muted-foreground",
        className,
      )}
      {...props}
    />
  ),
);
StatLabel.displayName = "StatLabel";

export { Stat, StatGrid, StatLabel, StatValue };
