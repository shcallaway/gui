import * as React from "react";

import { hasNode } from "../lib/present";
import { cn } from "../lib/utils";

type EmptyStateProps = Omit<React.ComponentProps<"div">, "title"> & {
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
  (
    { className, icon, title, description, actions, children, ...props },
    ref,
  ) => (
    <div
      ref={ref}
      data-slot="empty-state"
      className={cn(
        "min-w-0 rounded-lg border border-dashed border-border px-6 py-10 text-center text-ui leading-relaxed text-muted-foreground [overflow-wrap:anywhere]",
        className,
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

const EmptyStateIcon = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    aria-hidden="true"
    className={cn(
      "mx-auto mb-3 flex size-9 items-center justify-center text-foreground",
      className,
    )}
    {...props}
  />
));
EmptyStateIcon.displayName = "EmptyStateIcon";

const EmptyStateTitle = React.forwardRef<
  HTMLHeadingElement,
  React.ComponentProps<"h3">
>(({ className, children, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("font-medium text-foreground", className)}
    {...props}
  >
    {children}
  </h3>
));
EmptyStateTitle.displayName = "EmptyStateTitle";

const EmptyStateDescription = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentProps<"p">
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("mx-auto mt-1 max-w-md", className)} {...props} />
));
EmptyStateDescription.displayName = "EmptyStateDescription";

const EmptyStateActions = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("mt-4 flex flex-wrap justify-center gap-2", className)}
    {...props}
  />
));
EmptyStateActions.displayName = "EmptyStateActions";

export type { EmptyStateProps };
export {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
};
