import * as React from "react";

import { hasNode, isPresent } from "../lib/present";
import { PageDescription, PageTitle } from "../primitives/typography";

/**
 * Title block with optional actions: the first thing on a page. Pass
 * `title` and `description` for the common case, or compose PageTitle and
 * PageDescription as children. `action` sits to the right from `sm` up and
 * wrap below the text on a phone.
 */
interface PageHeaderProps extends Omit<
  React.ComponentProps<"div">,
  "title" | "className" | "style"
> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
}

type PageHeaderFrameProps = Omit<React.ComponentProps<"div">, "className"> & {
  action?: React.ReactNode;
};

/**
 * The shared frame: a plain stack, or a stack with an actions column when
 * `actions` is set. Not exported from the package; PageHeader renders it.
 */
const PageHeaderFrame = React.forwardRef<HTMLDivElement, PageHeaderFrameProps>(
  ({ action, children, ...props }, ref) =>
    hasNode(action) ? (
      <div
        ref={ref}
        data-slot="page-header"
        className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"
        {...props}
      >
        <div data-slot="page-header-text" className="min-w-0 space-y-1">
          {children}
        </div>
        {hasNode(action) ? (
          <div
            data-slot="page-header-actions"
            className="flex shrink-0 flex-wrap items-center gap-2"
          >
            {action}
          </div>
        ) : null}
      </div>
    ) : (
      <div
        ref={ref}
        data-slot="page-header"
        className="min-w-0 space-y-1"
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
