import * as React from "react";

import { hasNode } from "../lib/present";
import type { PlainProps } from "../lib/utils";
import { cn } from "../lib/utils";

type EmptyStateProps = Omit<PlainProps<"div">, "title"> & {
  /** Shorthand for the parts below; children still compose freely. */
  icon?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
};

/**
 * Dashed-border placeholder for empty lists and zero states. Pass `title`,
 * `description`, `icon` and `actions`, or compose the parts as children.
 */
const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ icon, title, description, actions, children, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="empty-state"
      className={cn(
        "min-w-0 rounded-lg border border-dashed border-border px-6 py-10 text-center text-ui leading-relaxed text-muted-foreground [overflow-wrap:anywhere]",
      )}
      {...props}
    >
      {hasNode(icon) ? <EmptyStateIcon>{icon}</EmptyStateIcon> : null}
      {hasNode(title) ? <EmptyStateTitle>{title}</EmptyStateTitle> : null}
      {hasNode(description) ? (
        <EmptyStateDescription>{description}</EmptyStateDescription>
      ) : null}
      {children}
      {hasNode(actions) ? (
        <EmptyStateActions>{actions}</EmptyStateActions>
      ) : null}
    </div>
  ),
);
EmptyState.displayName = "EmptyState";

const EmptyStateIcon = React.forwardRef<HTMLDivElement, PlainProps<"div">>(
  (props, ref) => (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "mx-auto mb-3 flex size-9 items-center justify-center text-foreground",
      )}
      {...props}
    />
  ),
);
EmptyStateIcon.displayName = "EmptyStateIcon";

const EmptyStateTitle = React.forwardRef<HTMLHeadingElement, PlainProps<"h3">>(
  ({ children, ...props }, ref) => (
    <h3 ref={ref} className={cn("font-medium text-foreground")} {...props}>
      {children}
    </h3>
  ),
);
EmptyStateTitle.displayName = "EmptyStateTitle";

const EmptyStateDescription = React.forwardRef<
  HTMLParagraphElement,
  PlainProps<"p">
>((props, ref) => (
  <p ref={ref} className={cn("mx-auto mt-1 max-w-md")} {...props} />
));
EmptyStateDescription.displayName = "EmptyStateDescription";

const EmptyStateActions = React.forwardRef<HTMLDivElement, PlainProps<"div">>(
  (props, ref) => (
    <div
      ref={ref}
      className={cn("mt-4 flex flex-wrap justify-center gap-2")}
      {...props}
    />
  ),
);
EmptyStateActions.displayName = "EmptyStateActions";

export type { EmptyStateProps };
export {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
};
