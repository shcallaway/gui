import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../lib/utils";

const selectVariants = cva(
  "flex min-w-0 w-full select-chevron rounded-md transition-colors [&_option]:bg-popover [&_option]:text-popover-foreground duration-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive aria-invalid:ring-1 aria-invalid:ring-destructive/30 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border border-input bg-card shadow-raised hover:border-foreground/20",
        // Toolbar/filter select: no chrome until interaction.
        ghost:
          "border border-transparent bg-transparent text-muted-foreground shadow-none hover:text-foreground",
      },
      size: {
        sm: "h-7 py-0.5 pr-6 pl-1.5 text-xs [background-position:right_0.375rem_center] touch:h-9 touch:text-base",
        default: "h-8 py-1 pr-7 pl-2.5 text-ui touch:h-10 touch:text-base",
        lg: "h-9 py-1 pr-8 pl-3 text-sm [background-position:right_0.625rem_center] touch:h-11 touch:text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

/**
 * Styled native `<select>`. Keeps the platform picker (best keyboard/mobile
 * behavior for zero JS) while matching Input's chrome; the native arrow is
 * replaced by a quiet chevron (`select-chevron` utility from theme.css).
 */
const Select = React.forwardRef<
  HTMLSelectElement,
  Omit<React.ComponentProps<"select">, "size"> &
    VariantProps<typeof selectVariants>
>(({ className, variant, size, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(selectVariants({ variant, size }), className)}
    {...props}
  >
    {children}
  </select>
));
Select.displayName = "Select";

export { Select, selectVariants };
