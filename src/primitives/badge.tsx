import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../lib/utils";
import type { Tone } from "../lib/tone";

const badgeVariants = cva(
  "inline-flex min-w-0 max-w-full w-fit items-center gap-1 rounded-full border font-medium leading-snug tabular-nums transition-colors [overflow-wrap:break-word]",
  {
    variants: {
      variant: {
        default: "border-transparent bg-secondary text-secondary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        // Deprecated alias of neutral: pills are filled, never outlined (rule 23).
        outline: "border-transparent bg-secondary text-secondary-foreground",
        // Quiet hairline pill for tags, filters and categories.
        neutral: "border-transparent bg-secondary text-secondary-foreground",
        // Status variants are soft tints so a row of them reads calm.
        destructive:
          "border-transparent bg-destructive/10 text-[color-mix(in_oklab,var(--destructive)_80%,var(--foreground))]",
        success:
          "border-transparent bg-success/10 text-[color-mix(in_oklab,var(--success)_80%,var(--foreground))]",
        warning:
          "border-transparent bg-warning/10 text-[color-mix(in_oklab,var(--warning)_80%,var(--foreground))]",
        info: "border-transparent bg-info/10 text-[color-mix(in_oklab,var(--info)_80%,var(--foreground))]",
      },
      size: {
        sm: "px-1.5 py-px text-2xs",
        default: "px-2 py-0.5 text-2xs",
        lg: "px-2.5 py-0.5 text-xs",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

/** The shared `tone` names, as the Badge variant that carries each one. */
const toneVariant = {
  neutral: "neutral",
  info: "info",
  success: "success",
  warning: "warning",
  danger: "destructive",
} as const satisfies Record<Tone, string>;

interface BadgeProps
  extends React.ComponentProps<"span">,
    VariantProps<typeof badgeVariants> {
  /**
   * Status tone shared with Alert, StatusDot and Toast. When set it picks the
   * matching variant (`danger` is the destructive tint) and wins over `variant`.
   */
  tone?: Tone;
  /** Render a leading status dot in the badge's text color. */
  dot?: boolean;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    { className, variant, tone, size, dot = false, children, ...props },
    ref,
  ) => (
    <span
      ref={ref}
      data-slot="badge"
      data-tone={tone}
      className={cn(
        badgeVariants({ variant: tone ? toneVariant[tone] : variant, size }),
        dot && "gap-1.5 pl-1.5",
        className,
      )}
      {...props}
    >
      {dot ? (
        <span
          aria-hidden="true"
          data-slot="badge-dot"
          className="size-1.5 shrink-0 rounded-full bg-current"
        />
      ) : null}
      {children}
    </span>
  ),
);
Badge.displayName = "Badge";

export { Badge, badgeVariants };
export type { BadgeProps };
