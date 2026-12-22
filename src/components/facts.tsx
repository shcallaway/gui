import * as React from "react";

import { positional } from "../lib/positional";
import { cn } from "../lib/utils";

interface FactItem {
  label: React.ReactNode;
  value: React.ReactNode;
}

interface FactsProps extends Omit<React.ComponentProps<"dl">, "children"> {
  /** One entity's attributes, at most 12. Metrics belong in a StatStrip. */
  items: FactItem[];
}

/**
 * A definition list of one thing's attributes. Label small and muted, value
 * in the body size. It lays out in as many 13rem columns as its container
 * holds: one column in a properties sidebar and on a phone (label over value), three or four
 * across a page, so a wide page fills with facts instead of empty space.
 */
const Facts = React.forwardRef<HTMLDListElement, FactsProps>(
  ({ className, items, ...props }, ref) => (
    <dl
      ref={ref}
      data-slot="facts"
      className={cn(
        "grid min-w-0 grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),1fr))] gap-x-8 gap-y-3 text-ui",
        className,
      )}
      {...props}
    >
      {positional(items, (item) => (
        // Label over value at every width: nothing wraps beside a long value.
        <div className="min-w-0">
          <dt className="text-xs text-muted-foreground">{item.label}</dt>
          <dd className="mt-0.5 min-w-0 [overflow-wrap:anywhere]">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  ),
);
Facts.displayName = "Facts";

export { Facts };
export type { FactItem, FactsProps };
