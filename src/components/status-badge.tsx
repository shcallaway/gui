import { cva } from "class-variance-authority";
import * as React from "react";

import { statusLabel, type Status } from "../lib/status";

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
  status: Status;
}

/**
 * A resource's status as a fixed set: `ok`, `attention`, `failing`, `off` or
 * `pending`, each with one colour and one label (Atlassian Lozenge, Primer
 * StateLabel). There is no label, colour or className prop; to say something
 * else, use a plain Badge.
 */
const StatusBadge = React.forwardRef<HTMLSpanElement, StatusBadgeProps>(
  ({ status }, ref) => (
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
  ),
);
StatusBadge.displayName = "StatusBadge";

export { StatusBadge };
export type { StatusBadgeProps };
