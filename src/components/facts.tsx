import * as React from "react";

import { positional } from "../lib/positional";

interface FactItem {
  label: React.ReactNode;
  value: React.ReactNode;
  /**
   * The value is an identifier, hash or client string: shown small, in the
   * mono face and breakable, so raw strings never read as prose.
   */
  code?: boolean;
}

interface FactsProps {
  /** One entity's attributes, at most 12. Metrics belong in a StatStrip. */
  items: FactItem[];
}

/**
 * The one description list (Primer's key-value pairs, Atlassian's
 * description list): a thing's attributes, label small and muted over the
 * value, one column at every width and in every place (a detail page's
 * properties column, a settings section, a sheet). There is no column count,
 * className or label width, so two lists cannot differ.
 */
const Facts = React.forwardRef<HTMLDListElement, FactsProps>(
  ({ items }, ref) => (
    <dl
      ref={ref}
      data-slot="facts"
      className="grid min-w-0 grid-cols-1 gap-y-3 text-ui"
    >
      {positional(items, (item) => (
        <div className="min-w-0">
          <dt className="text-xs text-muted-foreground">{item.label}</dt>
          <dd
            className={
              item.code === true
                ? "mt-0.5 min-w-0 font-mono text-xs break-all text-muted-foreground"
                : "mt-0.5 min-w-0 [overflow-wrap:anywhere]"
            }
          >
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
