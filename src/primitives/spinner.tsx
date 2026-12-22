import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import type { PlainProps } from "../lib/utils";
import { cn } from "../lib/utils";

const spinnerVariants = cva("animate-spin text-muted-foreground", {
  variants: {
    size: {
      sm: "size-3",
      default: "size-4",
      lg: "size-6",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

/** Indeterminate loading indicator. */
const Spinner = React.forwardRef<
  SVGSVGElement,
  PlainProps<"svg"> &
    VariantProps<typeof spinnerVariants> & { decorative?: boolean }
>(({ size, decorative = false, ...props }, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 24 24"
    fill="none"
    role={decorative ? undefined : "status"}
    aria-label={decorative ? undefined : "Loading"}
    aria-hidden={decorative || undefined}
    className={cn(spinnerVariants({ size }))}
    {...props}
  >
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="3"
      className="opacity-20"
    />
    <path
      d="M12 2a10 10 0 0 1 10 10"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
));
Spinner.displayName = "Spinner";

export { Spinner, spinnerVariants };
