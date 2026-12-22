import type { PlainProps } from "../lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "../lib/utils";

const textareaVariants = cva(
  "flex min-h-16 w-full resize-y rounded-md transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "border border-input bg-transparent shadow-xs",
        // Matches Input's ghost: no chrome until focus commits to it.
        ghost:
          "border border-transparent bg-muted shadow-none focus-visible:bg-transparent",
      },
      size: {
        sm: "px-2.5 py-1 text-sm touch:text-base",
        default: "px-3 py-2 text-sm touch:text-base",
        lg: "px-3 py-2.5 text-sm touch:text-base",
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
  Omit<PlainProps<"textarea">, "size"> &
    VariantProps<typeof textareaVariants>
>(({ variant, size, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(textareaVariants({ variant, size }))}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export { Textarea, textareaVariants };
