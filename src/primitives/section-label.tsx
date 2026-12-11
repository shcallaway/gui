import * as React from "react";

import { cn } from "../lib/utils";

/**
 * Uppercase tracked group header for sectioning lists and dashboards, with
 * optional count and right-aligned slot.
 */
const SectionLabel = React.forwardRef<
  HTMLElement,
  React.ComponentProps<"div"> & {
    count?: number;
    right?: React.ReactNode;
    headingLevel?: 2 | 3 | 4;
  }
>(({ className, children, count, right, headingLevel, ...props }, ref) => {
  const Comp = headingLevel
    ? (`h${headingLevel}` as "h2" | "h3" | "h4")
    : "div";
  return (
    <Comp
      ref={ref as React.Ref<HTMLHeadingElement & HTMLDivElement>}
      className={cn(
        "flex min-w-0 flex-wrap items-baseline gap-2 text-2xs font-medium uppercase leading-4 tracking-[0.08em] text-muted-foreground",
        className,
      )}
      {...props}
    >
      <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
      {count !== undefined ? (
        <span className="shrink-0 font-normal normal-case tabular-nums tracking-normal text-muted-foreground">
          {count}
        </span>
      ) : null}
      {right ? (
        <span className="min-w-0 w-full normal-case tracking-normal [overflow-wrap:anywhere] sm:ml-auto sm:w-auto">
          {right}
        </span>
      ) : null}
    </Comp>
  );
});
SectionLabel.displayName = "SectionLabel";

export { SectionLabel };
