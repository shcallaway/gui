import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../lib/utils";

const inputVariants = cva(
  "flex min-w-0 w-full rounded-md transition-colors duration-normal file:border-0 file:bg-transparent file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive aria-invalid:ring-1 aria-invalid:ring-destructive/30 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border border-input bg-card shadow-raised hover:border-foreground/20",
        // Toolbar search: no chrome until focus commits to it.
        ghost:
          "border border-transparent bg-muted shadow-none focus-visible:bg-card",
      },
      size: {
        // Inline/table density — pairs with Button size="sm".
        sm: "h-7 px-1.5 py-0.5 text-xs file:text-xs touch:h-9 touch:text-base",
        default:
          "h-8 px-2.5 py-1 text-ui file:text-ui touch:h-10 touch:text-base",
        lg: "h-9 px-3 py-1 text-sm file:text-sm touch:h-11 touch:text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const Input = React.forwardRef<
  HTMLInputElement,
  Omit<React.ComponentProps<"input">, "size"> &
    VariantProps<typeof inputVariants>
>(({ className, variant, size, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(inputVariants({ variant, size }), className)}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input, inputVariants };
