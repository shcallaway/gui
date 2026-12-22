import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import type { PlainProps } from "../lib/utils";
import { cn } from "../lib/utils";

const badgeVariants = cva(
  "inline-flex min-w-0 max-w-full w-fit items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium leading-snug tabular-nums transition-colors [overflow-wrap:break-word]",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "text-foreground",
      },
    },
    defaultVariants: {
      variant: "secondary",
    },
  },
);

interface BadgeProps
  extends
    Omit<PlainProps<"span">, "className" | "style">,
    VariantProps<typeof badgeVariants> {}

/**
 * shadcn's Badge: a short neutral label (a count, a kind, a version). It has
 * no status colours; a resource's status is a StatusBadge.
 */
const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant, ...props }, ref) => (
    <span
      ref={ref}
      data-slot="badge"
      className={cn(badgeVariants({ variant }))}
      {...props}
    />
  ),
);
Badge.displayName = "Badge";

export { Badge };
export type { BadgeProps };
