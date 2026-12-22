import * as React from "react";

import { positional } from "../lib/positional";
import { hasNode } from "../lib/present";

interface MetaLineProps {
  /** Short pieces of secondary text; empty ones are skipped. */
  items: React.ReactNode[];
}

/**
 * Secondary facts on one line, joined by "·" (Atlassian and Primer join
 * metadata the same way). Every list row, page header and batch item uses it,
 * so metadata never separates by a gap in one place and a dot in another.
 */
function MetaLine({ items }: MetaLineProps) {
  const shown = items.filter(hasNode);
  if (shown.length === 0) return null;
  return (
    <p
      data-slot="meta-line"
      className="min-w-0 text-xs text-muted-foreground tabular-nums [overflow-wrap:anywhere]"
    >
      {positional(shown, (item, position) => (
        <>
          {position > 0 ? <span aria-hidden="true"> · </span> : null}
          {item}
        </>
      ))}
    </p>
  );
}

export { MetaLine };
export type { MetaLineProps };
