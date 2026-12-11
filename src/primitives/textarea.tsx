import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../lib/utils";

const textareaVariants = cva(
  "flex w-full resize-y rounded-md transition-colors duration-normal placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive aria-invalid:ring-1 aria-invalid:ring-destructive/30 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border border-input bg-card shadow-raised hover:border-foreground/20",
        // Matches Input's ghost: no chrome until focus commits to it.
        ghost:
          "border border-transparent bg-muted shadow-none focus-visible:bg-card",
      },
      size: {
        sm: "px-1.5 py-1 text-xs touch:text-base",
        default: "px-2.5 py-1.5 text-ui touch:text-base",
        lg: "px-3 py-2 text-sm touch:text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

/** Styled native `<textarea>` that mirrors Input's chrome. */
const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  Omit<React.ComponentProps<"textarea">, "size"> &
    VariantProps<typeof textareaVariants>
>(({ className, variant, size, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(textareaVariants({ variant, size }), className)}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export { Textarea, textareaVariants };
