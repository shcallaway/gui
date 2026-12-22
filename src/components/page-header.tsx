import * as React from "react";

import { hasNode, isPresent } from "../lib/present";
import { cn } from "../lib/utils";
import { PageDescription, PageTitle } from "../primitives/typography";

/**
 * Title block with optional actions: the first thing on a page. Pass
 * `title` and `description` for the common case, or compose PageTitle and
 * PageDescription as children. `actions` sit to the right from `sm` up and
 * wrap below the text on a phone.
 */
interface PageHeaderProps extends Omit<React.ComponentProps<"div">, "title"> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
}

type PageHeaderFrameProps = React.ComponentProps<"div"> & {
  actions?: React.ReactNode;
};

/**
 * The shared frame: a plain stack, or a stack with an actions column when
 * `actions` is set. Not exported from the package; PageHeader renders it.
 */
const PageHeaderFrame = React.forwardRef<HTMLDivElement, PageHeaderFrameProps>(
  ({ className, actions, children, ...props }, ref) =>
    hasNode(actions) ? (
      <div
        ref={ref}
        data-slot="page-header"
        className={cn(
          "flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between",
          className,
        )}
        {...props}
      >
        <div data-slot="page-header-text" className="min-w-0 space-y-1">
          {children}
        </div>
        {hasNode(actions) ? (
          <div
            data-slot="page-header-actions"
            className="flex shrink-0 flex-wrap items-center gap-2"
          >
            {actions}
          </div>
        ) : null}
      </div>
    ) : (
      <div
        ref={ref}
        data-slot="page-header"
        className={cn("min-w-0 space-y-1", className)}
        {...props}
      >
        {children}
      </div>
    ),
);
PageHeaderFrame.displayName = "PageHeaderFrame";

const PageHeader = React.forwardRef<HTMLDivElement, PageHeaderProps>(
  ({ title, description, children, ...props }, ref) => (
    <PageHeaderFrame ref={ref} {...props}>
      {isPresent(title) ? <PageTitle>{title}</PageTitle> : null}
      {isPresent(description) ? (
        <PageDescription>{description}</PageDescription>
      ) : null}
      {children}
    </PageHeaderFrame>
  ),
);
PageHeader.displayName = "PageHeader";

export { PageHeader };
export type { PageHeaderProps };
