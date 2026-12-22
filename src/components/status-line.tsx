import * as React from "react";

import { hasText } from "../lib/has-text";
import type { Status } from "../lib/status";
import { StatusDot } from "../primitives/status-dot";

interface StatusLineProps {
  /** The shared status set; the same keys as StatusBadge. */
  status: Status;
  /** The sentence about the state ("Approvals are on until 5 PM"). */
  children: React.ReactNode;
  /**
   * The one action that changes this state ("Turn off", "Change"), shown as a
   * link on the line it acts on. Give `onClick`, or `href` for navigation.
   */
  action?: { label: string; onClick?: () => void; href?: string };
}

/**
 * One line that says what state something is in: a mode, a connection, a
 * running window. Persistent states are a StatusLine, not an Alert: an Alert
 * is for something that needs attention now. Use it in a page's `meta` slot.
 */
const StatusLine = React.forwardRef<HTMLDivElement, StatusLineProps>(
  ({ status, action, children }, ref) => (
    <div
      ref={ref}
      data-slot="status-line"
      data-status={status}
      className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-ui text-muted-foreground"
    >
      <StatusDot status={status}>
        <span className="text-foreground">{children}</span>
      </StatusDot>
      {action ? (
        <>
          <span aria-hidden="true">·</span>
          {hasText(action.href) ? (
            <a
              href={action.href}
              className="text-primary underline-offset-4 hover:underline"
            >
              {action.label}
            </a>
          ) : (
            <button
              type="button"
              onClick={action.onClick}
              className="text-primary underline-offset-4 hover:underline"
            >
              {action.label}
            </button>
          )}
        </>
      ) : null}
    </div>
  ),
);
StatusLine.displayName = "StatusLine";

export { StatusLine };
export type { StatusLineProps };
