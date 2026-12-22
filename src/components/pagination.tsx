import * as React from "react";

import { isPresent } from "../lib/present";
import { cn } from "../lib/utils";
import { BaseButton } from "../primitives/button";

interface PaginationProps extends Omit<
  React.ComponentProps<"nav">,
  "onChange"
> {
  /** Current page, starting at 1. */
  page: number;
  pageCount: number;
  /** With `pageSize`, the summary reads "26–50 of 240"; otherwise "Page 2 of 10". */
  total?: number;
  pageSize?: number;
  /** Button mode: called with the new page. */
  onPageChange?: (page: number) => void;
  /** Link mode: the URL of a page, so each page is a real, crawlable link. */
  hrefFor?: (page: number) => string;
}

/**
 * Previous and next with a one-line summary. A list that can pass 30 rows
 * pages like every other list; use `hrefFor` when pages are URLs and
 * `onPageChange` when they are client state.
 */
const Pagination = React.forwardRef<HTMLElement, PaginationProps>(
  (
    {
      className,
      page,
      pageCount,
      total,
      pageSize,
      onPageChange,
      hrefFor,
      ...props
    },
    ref,
  ) => {
    const hasRange = isPresent(total) && isPresent(pageSize) && total > 0;
    const from = hasRange ? (page - 1) * pageSize + 1 : 0;
    const to = hasRange ? Math.min(page * pageSize, total) : 0;
    const step = (label: string, target: number, disabled: boolean) =>
      hrefFor ? (
        <BaseButton
          asChild
          variant="outline"
          size="sm"
          aria-disabled={disabled || undefined}
          tabIndex={disabled ? -1 : undefined}
        >
          <a
            href={disabled ? undefined : hrefFor(target)}
            rel={label === "Next" ? "next" : "prev"}
          >
            {label}
          </a>
        </BaseButton>
      ) : (
        <BaseButton
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled}
          onClick={() => onPageChange?.(target)}
        >
          {label}
        </BaseButton>
      );
    return (
      <nav
        ref={ref}
        aria-label="Pagination"
        data-slot="pagination"
        className={cn(
          "flex min-w-0 items-center justify-between gap-3 text-ui text-muted-foreground tabular-nums",
          className,
        )}
        {...props}
      >
        <p className="min-w-0" aria-live="polite">
          {hasRange
            ? `${from}–${to} of ${total}`
            : `Page ${page} of ${pageCount}`}
        </p>
        <div className="flex shrink-0 items-center gap-2">
          {step("Previous", page - 1, page <= 1)}
          {step("Next", page + 1, page >= pageCount)}
        </div>
      </nav>
    );
  },
);
Pagination.displayName = "Pagination";

export { Pagination };
export type { PaginationProps };
