import * as React from "react";

import { hasText } from "../lib/has-text";
import type { Status } from "../lib/status";
import { StatusDot } from "../primitives/status-dot";

/** An action on the state: a link-styled button, or a link when `href` is set. */
interface StatusLineAction {
  label: string;
  onClick?: () => void;
  href?: string;
  /** Disabled while another action runs. */
  disabled?: boolean;
}

interface StatusLineProps {
  /** The shared status set; the same keys as StatusBadge. */
  status: Status;
  /** The sentence about the state ("Approvals are on until 5 PM"). */
  children: React.ReactNode;
  /**
   * The actions that change or test this state ("Turn off", "Send test"),
   * shown after the sentence as links, joined by "·". Every state with
   * actions looks like this; there is no button row under it.
   */
  actions?: StatusLineAction[];
}

const linkClass =
  "text-[color-mix(in_oklab,var(--primary)_65%,var(--foreground))] underline-offset-4 hover:underline disabled:pointer-events-none disabled:opacity-50";

/**
 * One line that says what state something is in: a mode, a connection, a
 * running window, with its actions after it. Persistent states are a
 * StatusLine, not an Alert: an Alert is for something that needs attention
 * now. Use it in a page's `meta` slot or at the top of a settings section.
 */
const StatusLine = React.forwardRef<HTMLDivElement, StatusLineProps>(
  ({ status, actions, children }, ref) => (
    <div
      ref={ref}
      data-slot="status-line"
      data-status={status}
      className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-ui text-muted-foreground"
    >
      <StatusDot status={status}>
        <span className="text-foreground">{children}</span>
      </StatusDot>
      {actions?.map((action) => (
        <React.Fragment key={action.label}>
          <span aria-hidden="true">·</span>
          {hasText(action.href) ? (
            <a href={action.href} className={linkClass}>
              {action.label}
            </a>
          ) : (
            <button
              type="button"
              disabled={action.disabled === true}
              onClick={action.onClick}
              className={linkClass}
            >
              {action.label}
            </button>
          )}
        </React.Fragment>
      ))}
    </div>
  ),
);
StatusLine.displayName = "StatusLine";

export { StatusLine };
export type { StatusLineAction, StatusLineProps };
