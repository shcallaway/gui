import type { PlainProps } from "../lib/utils";
import * as React from "react";

import { cn } from "../lib/utils";

const StatGrid = React.forwardRef<
  HTMLDivElement,
  PlainProps<"div"> & { columns?: 2 | 3 | 4 }
>(({ columns = 3, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "grid grid-cols-1 gap-3 sm:grid-cols-2",
      columns === 3 && "lg:grid-cols-3",
      columns === 4 && "lg:grid-cols-4",
    )}
    {...props}
  />
));
StatGrid.displayName = "StatGrid";

const Stat = React.forwardRef<HTMLDivElement, PlainProps<"div">>(
  (props, ref) => (
    <div
      ref={ref}
      className={cn("min-w-0 rounded-lg bg-muted/40 px-4 py-3")}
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
  PlainProps<"div"> & { mono?: boolean }
>(({ mono = false, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "text-2xl leading-8 font-semibold tabular-nums",
      mono ? "font-mono tracking-tight" : "font-sans tracking-[-0.02em]",
    )}
    {...props}
  />
));
StatValue.displayName = "StatValue";

const StatLabel = React.forwardRef<HTMLDivElement, PlainProps<"div">>(
  (props, ref) => (
    <div
      ref={ref}
      className={cn(
        "mt-0.5 text-xs font-medium text-muted-foreground",
      )}
      {...props}
    />
  ),
);
StatLabel.displayName = "StatLabel";

export { Stat, StatGrid, StatLabel, StatValue };
