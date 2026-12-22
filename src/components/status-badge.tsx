import { cva } from "class-variance-authority";
import * as React from "react";

import { type Status, statusLabel } from "../lib/status";

const statusBadgeVariants = cva(
  "inline-flex w-fit max-w-full items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium leading-snug whitespace-nowrap",
  {
    variants: {
      status: {
        ok: "bg-success/10 text-[color-mix(in_oklab,var(--success)_80%,var(--foreground))]",
        attention:
          "bg-warning/10 text-[color-mix(in_oklab,var(--warning)_80%,var(--foreground))]",
        failing:
          "bg-destructive/10 text-[color-mix(in_oklab,var(--destructive)_80%,var(--foreground))]",
        off: "bg-secondary text-secondary-foreground",
        pending:
          "bg-info/10 text-[color-mix(in_oklab,var(--info)_80%,var(--foreground))]",
      },
    },
  },
);

interface StatusBadgeProps {
  /** One of the five fixed statuses. `ok` renders nothing. */
  status: Status;
}

/**
 * A resource's status: one of five fixed statuses (`ok`, `attention`,
 * `failing`, `off`, `pending`), each with one colour and one label set by gui
 * (Atlassian Lozenge, Primer StateLabel). `ok` renders no badge: Polaris does
 * not badge the default state, so only what needs a look shows one. It shows
 * once per item, never again in the meta line or facts. No colour, label or
 * className prop; to say something else, use a plain Badge.
 */
const StatusBadge = React.forwardRef<HTMLSpanElement, StatusBadgeProps>(
  ({ status }, ref) => {
    if (status === "ok") return null;
    return (
      <span
        ref={ref}
        data-slot="status-badge"
        data-status={status}
        className={statusBadgeVariants({ status })}
      >
        <span
          aria-hidden="true"
          className="size-1.5 shrink-0 rounded-full bg-current"
        />
        {statusLabel[status]}
      </span>
    );
  },
);
StatusBadge.displayName = "StatusBadge";

export { StatusBadge };
export type { StatusBadgeProps };
