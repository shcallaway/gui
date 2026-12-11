import * as React from "react";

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
 * A definition list of one thing's attributes: the properties sidebar of a
 * detail page. Label small and muted, value in the body size.
 */
const Facts = React.forwardRef<HTMLDListElement, FactsProps>(
  ({ className, items, ...props }, ref) => (
    <dl
      ref={ref}
      data-slot="facts"
      className={cn("grid min-w-0 gap-3 text-ui", className)}
      {...props}
    >
      {items.map((item, index) => (
        <div key={index} className="min-w-0">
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
