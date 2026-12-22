import * as React from "react";

import { LoadingState } from "../components/loading-state";
import {
  OverflowMenu,
  type OverflowMenuItem,
} from "../components/overflow-menu";
import { PageHeader } from "../components/page-header";
import { hasNode, isPresent } from "../lib/present";
import {
  Alert,
  AlertActions,
  AlertDescription,
  AlertTitle,
} from "../primitives/alert";
import { BaseButton } from "../primitives/button";

/** Where a page's data is: usable, on its way, or failed. */
type PageStatus = "ready" | "loading" | "error";

interface PageProps extends Omit<
  React.ComponentProps<"div">,
  "title" | "className" | "style"
> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /**
   * The page's one primary action (a Button), in the header's fixed slot.
   * Row actions belong in a ResourceList, not here.
   */
  action?: React.ReactNode;
  /**
   * Rare or destructive actions on the page ("Remove policy"), in a "…" menu
   * after the primary action in the header (Primer's PageHeader). Each one
   * that is destructive asks first. Never a lone "…" inside the body.
   */
  menu?: OverflowMenuItem[];
  /** Names the thing the menu belongs to ("this policy"). */
  menuLabel?: string;
  /** One plain line under the header: a date, a status badge. */
  meta?: React.ReactNode;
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
            <BaseButton
              type="button"
              size="sm"
              variant="outline"
              onClick={onRetry}
            >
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
 * this page with a fixed body layout, and every template has the same width
 * (Polaris offers a default width and a full width; gui offers only the
 * default). The description is optional; the header and body spacing is the
 * same with or without one.
 */
const Page = React.forwardRef<HTMLDivElement, PageProps>(
  (
    {
      title,
      description,
      action,
      menu,
      menuLabel = title === undefined || typeof title !== "string"
        ? "this page"
        : title,
      meta,
      status,
      error,
      onRetry,
      children,
      ...props
    },
    ref,
  ) => {
    const hasMenu = menu !== undefined && menu.length > 0;
    return (
      <div
        ref={ref}
        data-slot="page"
        className="mx-auto flex w-full min-w-0 max-w-4xl flex-col gap-6"
        {...props}
      >
        {isPresent(title) ||
        isPresent(description) ||
        hasNode(action) ||
        hasMenu ? (
          <PageHeader
            title={title}
            description={description}
            action={
              hasMenu ? (
                <>
                  {action}
                  <OverflowMenu label={menuLabel} items={menu} />
                </>
              ) : (
                action
              )
            }
          />
        ) : null}
        {hasNode(meta) ? (
          <div className="-mt-3 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            {meta}
          </div>
        ) : null}
        <PageBody status={status} error={error} onRetry={onRetry}>
          {children}
        </PageBody>
      </div>
    );
  },
);
Page.displayName = "Page";

export { Page };
export type { PageProps, PageStatus };
