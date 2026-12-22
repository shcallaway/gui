import * as React from "react";

import { hasNode } from "../lib/present";
import type { PlainProps } from "../lib/utils";
import { cn } from "../lib/utils";

/**
 * Uppercase tracked group header for sectioning lists and dashboards, with
 * optional count and right-aligned slot.
 */
const SectionLabel = React.forwardRef<
  HTMLElement,
  PlainProps<"div"> & {
    count?: number;
    right?: React.ReactNode;
    headingLevel?: 2 | 3 | 4;
  }
>(({ children, count, right, headingLevel, ...props }, ref) => {
  const tag =
    headingLevel === undefined ? "div" : (`h${headingLevel}` as const);
  return React.createElement(
    tag,
    {
      ref,
      className: cn(
        "flex min-w-0 flex-wrap items-baseline gap-2 text-2xs font-medium uppercase leading-4 tracking-[0.08em] text-muted-foreground",
      ),
      ...props,
    },
    <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>,
    count !== undefined ? (
      <span className="shrink-0 font-normal normal-case tabular-nums tracking-normal text-muted-foreground">
        {count}
      </span>
    ) : null,
    hasNode(right) ? (
      <span className="min-w-0 w-full normal-case tracking-normal [overflow-wrap:anywhere] sm:ml-auto sm:w-auto">
        {right}
      </span>
    ) : null,
  );
});
SectionLabel.displayName = "SectionLabel";

export { SectionLabel };
