import { cva } from "class-variance-authority";
import * as React from "react";

import { resolveStatus, type StatusValue } from "../lib/status";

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
  /** A tone, or `{ tone, label }` with the app's own word for it. */
  status: StatusValue;
}

/**
 * A resource's status: one of five fixed tones (`ok`, `attention`, `failing`,
 * `off`, `pending`), each with one colour, and a label that is the domain word
 * ("Done", "Denied") from the app's typed map as `{ tone, label }` (Atlassian
 * Lozenge, Primer StateLabel). It shows once per item, never again in the
 * meta line or facts. No colour or className prop; to say something else, use
 * a plain Badge.
 */
const StatusBadge = React.forwardRef<HTMLSpanElement, StatusBadgeProps>(
  ({ status }, ref) => {
    const { tone, label } = resolveStatus(status);
    return (
      <span
        ref={ref}
        data-slot="status-badge"
        data-status={tone}
        className={statusBadgeVariants({ status: tone })}
      >
        <span
          aria-hidden="true"
          className="size-1.5 shrink-0 rounded-full bg-current"
        />
        {label}
      </span>
    );
  },
);
StatusBadge.displayName = "StatusBadge";

export { StatusBadge };
export type { StatusBadgeProps };
