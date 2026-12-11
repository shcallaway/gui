import * as React from "react";

import { cn } from "../lib/utils";
import { Stat, StatGrid, StatLabel, StatValue } from "./stat";

interface StatStripItem {
  label: React.ReactNode;
  /** The number, already formatted (`$12.40`, `1,204`). */
  value: React.ReactNode;
  /** One short line of context under the label (a delta, a unit). */
  detail?: React.ReactNode;
}

interface StatStripProps extends Omit<React.ComponentProps<"div">, "children"> {
  items: StatStripItem[];
}

/**
 * The headline numbers of a report: value large, label small, one optional
 * line of detail. Two to four items; more than that is a table.
 */
const StatStrip = React.forwardRef<HTMLDivElement, StatStripProps>(
  ({ className, items, ...props }, ref) => (
    <StatGrid
      columns={items.length >= 4 ? 4 : items.length === 3 ? 3 : 2}
      ref={ref}
      data-slot="stat-strip"
      className={cn("grid-cols-2", className)}
      {...props}
    >
      {items.map((item, index) => (
        <Stat key={index}>
          <StatValue>{item.value}</StatValue>
          <StatLabel>{item.label}</StatLabel>
          {item.detail ? (
            <div className="mt-1.5 min-w-0 text-xs text-faint tabular-nums [overflow-wrap:anywhere]">
              {item.detail}
            </div>
          ) : null}
        </Stat>
      ))}
    </StatGrid>
  ),
);
StatStrip.displayName = "StatStrip";

export { StatStrip };
export type { StatStripItem, StatStripProps };
