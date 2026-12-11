import type * as React from "react";

import { LoadingState } from "../components/loading-state";
import {
  Alert,
  AlertActions,
  AlertDescription,
  AlertTitle,
} from "../primitives/alert";
import { Button } from "../primitives/button";

/** Where a page's data is: usable, on its way, or failed. */
type PageStatus = "ready" | "loading" | "error";

interface PageStateProps {
  status?: PageStatus;
  /** The reason a failed load gives; shown under the error title. */
  error?: React.ReactNode;
  /** Adds a single Try again action to the error state. */
  onRetry?: () => void;
  children?: React.ReactNode;
}

/**
 * The loading and error states every app page shares, so a list page, a
 * report and a detail page fail the same way. Internal to the templates.
 */
function PageState({
  status = "ready",
  error,
  onRetry,
  children,
}: PageStateProps) {
  if (status === "loading") return <LoadingState />;
  if (status === "error") {
    return (
      <Alert tone="danger" data-slot="page-error">
        <AlertTitle>Couldn&apos;t load this page</AlertTitle>
        {error ? <AlertDescription>{error}</AlertDescription> : null}
        {onRetry ? (
          <AlertActions>
            <Button type="button" size="sm" variant="outline" onClick={onRetry}>
              Try again
            </Button>
          </AlertActions>
        ) : null}
      </Alert>
    );
  }
  return <>{children}</>;
}

export { PageState };
export type { PageStateProps, PageStatus };
