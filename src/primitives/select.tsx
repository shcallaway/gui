import type { PlainProps } from "../lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "../lib/utils";

const selectVariants = cva(
  "flex min-w-0 w-full select-chevron rounded-md transition-[color,box-shadow] outline-none [&_option]:bg-popover [&_option]:text-popover-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "border border-input bg-transparent shadow-xs",
        // Toolbar/filter select: no chrome until interaction.
        ghost:
          "border border-transparent bg-transparent text-muted-foreground shadow-none hover:text-foreground",
      },
      size: {
        sm: "h-8 py-0.5 pr-7 pl-2.5 text-sm [background-position:right_0.375rem_center] touch:h-9 touch:text-base",
        default: "h-9 py-1 pr-8 pl-3 text-sm touch:h-10 touch:text-base",
        lg: "h-10 py-2 pr-8 pl-3 text-sm [background-position:right_0.625rem_center] touch:h-11 touch:text-base",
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
  Omit<PlainProps<"select">, "size"> &
    VariantProps<typeof selectVariants>
>(({ variant, size, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(selectVariants({ variant, size }))}
    {...props}
  >
    {children}
  </select>
));
Select.displayName = "Select";

export { Select, selectVariants };
