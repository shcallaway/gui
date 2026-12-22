import * as React from "react";

import { StatStrip, type StatStripItem } from "../components/stat-strip";
import { hasNode } from "../lib/present";
import { Page, type PageProps } from "./page";

interface ReportPageProps extends PageProps {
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
 * tables and paged lists as sections. Numbers come first (shadcn's dashboard block) and lists page; a
 * report is read top-down, so there is no sidebar of facts.
 */
const ReportPage = React.forwardRef<HTMLDivElement, ReportPageProps>(
  ({ window, stats, children, ...props }, ref) => {
    return (
      <Page ref={ref} {...props}>
        {hasNode(window) ? (
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
            {window}
          </div>
        ) : null}
        {stats !== undefined && stats.length > 0 ? (
          <StatStrip items={stats} />
        ) : null}
        {children}
      </Page>
    );
  },
);
ReportPage.displayName = "ReportPage";

export { ReportPage };
export type { ReportPageProps };
