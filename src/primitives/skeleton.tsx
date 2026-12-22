import type { PlainProps } from "../lib/utils";
import type * as React from "react";

import { cn } from "../lib/utils";

/** shadcn/ui skeleton: a pulsing placeholder block. */
function Skeleton(props: PlainProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-accent")}
      {...props}
    />
  );
}

export { Skeleton };
