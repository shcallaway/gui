import * as React from "react";

import { LoadingState } from "../components/loading-state";
import { PageHeader } from "../components/page-header";
import { hasNode, isPresent } from "../lib/present";
import { cn } from "../lib/utils";
import {
  Alert,
  AlertActions,
  AlertDescription,
  AlertTitle,
} from "../primitives/alert";
import { BaseButton } from "../primitives/button";

/** Where a page's data is: usable, on its way, or failed. */
type PageStatus = "ready" | "loading" | "error";

interface PageProps extends Omit<React.ComponentProps<"div">, "title"> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Header actions; at most one primary. */
  actions?: React.ReactNode;
  /** One plain line under the header: a date, a status badge. */
  meta?: React.ReactNode;
  /** A TabsList that switches views of this same page. */
  tabs?: React.ReactNode;
  status?: PageStatus;
  /** The reason a failed load gives. */
  error?: React.ReactNode;
  /** Adds a single Try again action to the error state. */
  onRetry?: () => void;
}

function PageBody({
  status,
  error,
  onRetry,
  children,
}: {
  status: PageStatus | undefined;
  error: React.ReactNode;
  onRetry: (() => void) | undefined;
  children: React.ReactNode;
}) {
  if (status === "loading") {
    return <LoadingState className="min-h-40 py-0" aria-busy />;
  }
  if (status === "error") {
    return (
      <Alert tone="danger" data-slot="page-error">
        <AlertTitle>Couldn&apos;t load this page</AlertTitle>
        {hasNode(error) ? <AlertDescription>{error}</AlertDescription> : null}
        {onRetry ? (
          <AlertActions>
            <BaseButton type="button" size="sm" variant="outline" onClick={onRetry}>
              Try again
            </BaseButton>
          </AlertActions>
        ) : null}
      </Alert>
    );
  }
  return children;
}

/**
 * The page inside AppShell: the title block (as in shadcn's dashboard
 * blocks), then the body. One fixed width and one rhythm; there is no width
 * option. While `status` is `loading` or `error` the body is replaced by the
 * shared state. The list, detail, settings, form and report templates are
 * this page with a fixed body layout.
 */
const Page = React.forwardRef<HTMLDivElement, PageProps>(
  (
    {
      title,
      description,
      actions,
      meta,
      tabs,
      status,
      error,
      onRetry,
      className,
      children,
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      data-slot="page"
      className={cn(
        "mx-auto flex w-full min-w-0 max-w-5xl flex-col gap-6",
        className,
      )}
      {...props}
    >
      {isPresent(title) || isPresent(description) || hasNode(actions) ? (
        <PageHeader title={title} description={description} actions={actions} />
      ) : null}
      {hasNode(meta) ? (
        <div className="-mt-3 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          {meta}
        </div>
      ) : null}
      {tabs}
      <PageBody status={status} error={error} onRetry={onRetry}>
        {children}
      </PageBody>
    </div>
  ),
);
Page.displayName = "Page";

export { Page };
export type { PageProps, PageStatus };
