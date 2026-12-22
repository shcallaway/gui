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
 * A definition list of one thing's attributes. Label small and muted, value
 * in the body size. It lays out in as many 13rem columns as its container
 * holds: one column in a properties sidebar, label beside value on a phone, three or four
 * across a page, so a wide page fills with facts instead of empty space.
 */
const Facts = React.forwardRef<HTMLDListElement, FactsProps>(
  ({ className, items, ...props }, ref) => (
    <dl
      ref={ref}
      data-slot="facts"
      className={cn(
        "grid min-w-0 grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),1fr))] gap-x-8 gap-y-3 text-ui max-sm:gap-y-2",
        className,
      )}
      {...props}
    >
      {items.map((item, index) => (
        // On a phone, label beside value keeps a long list short.
        <div
          // oxlint-disable-next-line react/no-array-index-key -- facts have no id and the list is static per render
          key={index}
          className="min-w-0 max-sm:grid max-sm:grid-cols-[minmax(6rem,35%)_minmax(0,1fr)] max-sm:items-baseline max-sm:gap-x-4"
        >
          <dt className="text-xs text-muted-foreground max-sm:text-ui">
            {item.label}
          </dt>
          <dd className="mt-0.5 min-w-0 [overflow-wrap:anywhere] max-sm:mt-0">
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
