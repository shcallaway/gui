import type { PlainProps } from "../lib/utils";
import * as React from "react";

import { cn } from "../lib/utils";
import { Spinner } from "../primitives/spinner";

export interface LoadingStateProps extends PlainProps<"div"> {
  label?: string;
}

/**
 * Centered spinner + label for section/page loading. The composed loading UI
 * apps kept hand-rolling as `<div>Loading…</div>`.
 */
const LoadingState = React.forwardRef<HTMLDivElement, LoadingStateProps>(
  ({ label = "Loading…", ...props }, ref) => (
    <div
      ref={ref}
      role="status"
      className={cn(
        "flex min-w-0 items-center justify-center gap-2 py-16 text-ui text-muted-foreground",
      )}
      {...props}
    >
      <Spinner decorative size="sm" />
      <span className="min-w-0 [overflow-wrap:anywhere]">{label}</span>
    </div>
  ),
);
LoadingState.displayName = "LoadingState";

export { LoadingState };
