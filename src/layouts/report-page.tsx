import * as React from "react";

import { StatStrip, type StatStripItem } from "../components/stat-strip";
import { AppPage, type AppPageProps } from "./app-page";

interface ReportPageProps extends AppPageProps {
  /**
   * The window the numbers cover, as one line or a control that sets it
   * (`Last 30 days · updated 2 minutes ago`, a ToggleGroup). Sits under the header.
   */
  window?: React.ReactNode;
  /** The headline numbers, two to four. Hidden while the report is loading or has failed. */
  stats?: StatStripItem[];
}

/**
 * The report template: header, the window line, the stat strip, then ranked
 * tables and paged lists as sections. Numbers come first and lists page; a
 * report is read top-down, so there is no sidebar of facts.
 */
const ReportPage = React.forwardRef<HTMLElement, ReportPageProps>(
  ({ window, stats, layout = "canvas", rhythm, children, ...props }, ref) => {
    // Numbers belong to a loaded report: while it loads or has failed, only the window shows.
    const showStats = !props.status || props.status === "ready";
    return (
      <AppPage
        ref={ref}
        layout={layout}
        rhythm={rhythm ?? "default"}
        lead={
          window || (showStats && stats?.length) ? (
            <div
              data-slot="report-summary"
              className="flex min-w-0 flex-col gap-4"
            >
              {window ? (
                <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 text-ui text-muted-foreground">
                  {window}
                </div>
              ) : null}
              {showStats && stats?.length ? <StatStrip items={stats} /> : null}
            </div>
          ) : undefined
        }
        {...props}
      >
        {children}
      </AppPage>
    );
  },
);
ReportPage.displayName = "ReportPage";

export { ReportPage };
export type { ReportPageProps };
