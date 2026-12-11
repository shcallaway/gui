import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../lib/utils";

const pageStackVariants = cva("flex min-w-0 w-full flex-col", {
  variants: {
    rhythm: {
      compact: "gap-4 sm:gap-6",
      default: "gap-8 sm:gap-10",
      relaxed: "gap-10 sm:gap-12",
    },
  },
  defaultVariants: { rhythm: "default" },
});

type PageRhythm = NonNullable<VariantProps<typeof pageStackVariants>["rhythm"]>;

/** Owns vertical rhythm between route-level page regions. */
const PageStack = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & { rhythm?: PageRhythm }
>(({ className, rhythm, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="page-stack"
    className={cn(pageStackVariants({ rhythm }), className)}
    {...props}
  />
));
PageStack.displayName = "PageStack";

export { PageStack, pageStackVariants };
export type { PageRhythm };
