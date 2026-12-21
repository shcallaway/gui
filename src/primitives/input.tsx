import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../lib/utils";

const inputVariants = cva(
  "flex min-w-0 w-full rounded-md transition-[color,box-shadow] outline-none file:border-0 file:bg-transparent file:font-medium placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "border border-input bg-transparent shadow-xs",
        // Toolbar search: no chrome until focus commits to it.
        ghost:
          "border border-transparent bg-muted shadow-none focus-visible:bg-transparent",
      },
      size: {
        sm: "h-8 px-2.5 py-0.5 text-sm file:text-sm touch:h-9 touch:text-base",
        default:
          "h-9 px-3 py-1 text-sm file:text-sm touch:h-10 touch:text-base",
        lg: "h-10 px-3 py-2 text-sm file:text-sm touch:h-11 touch:text-base",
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
