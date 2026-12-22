import * as React from "react";

import { hasNode } from "../lib/present";
import type { Tone } from "../lib/tone";
import { cn } from "../lib/utils";
import { StatusDot } from "../primitives/status-dot";

interface StatusLineProps extends React.ComponentProps<"div"> {
  /** `neutral` for the normal state; `info` for a deliberate temporary mode; `warning`/`danger` only when it needs attention. */
  tone?: Tone;
  /**
   * The one action that changes this state ("Turn off", "Change"), as a
   * `Button variant="link" size="sm"` or a TextLink. It sits on the line it
   * acts on, never in the page's action slot.
   */
  action?: React.ReactNode;
}

/**
 * One line that says what state something is in: a mode, a connection, a
 * running window. Persistent states are a StatusLine, not an Alert: an Alert
 * is for something that needs attention now. Use it in a page's `meta` slot
 * for the page's own state, or a DecisionQueue's `status` for the queue's.
 */
const StatusLine = React.forwardRef<HTMLDivElement, StatusLineProps>(
  ({ tone = "neutral", action, className, children, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="status-line"
      data-tone={tone}
      className={cn(
        "flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-ui text-muted-foreground",
        className,
      )}
      {...props}
    >
      <StatusDot tone={tone} className="tabular-nums">
        <span className="text-foreground">{children}</span>
      </StatusDot>
      {hasNode(action) ? (
        <>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center">{action}</span>
        </>
      ) : null}
    </div>
  ),
);
StatusLine.displayName = "StatusLine";

export { StatusLine };
export type { StatusLineProps };
