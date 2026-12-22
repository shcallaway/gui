import * as React from "react";

import { Facts, type FactItem } from "../components/facts";
import { StatusBadge } from "../components/status-badge";
import { SectionHeader } from "../compositions/section-header";
import { hasNode } from "../lib/present";
import type { StatusValue } from "../lib/status";
import { Page, type PageProps } from "./page";

interface DetailPageProps extends PageProps {
  /** The record's status, as a StatusBadge under the title. */
  state?: StatusValue;
  /** One entity's attributes (at most 12), beside the body from `lg` up. */
  facts?: FactItem[];
  /** Heading of the related section; defaults to "Related". */
  relatedTitle?: React.ReactNode;
  /** Links to other entities, always at the end of the page, never in the side column. */
  related?: React.ReactNode;
}

/**
 * The detail template: header, then the body next to a properties column,
 * then a related section at the end. The properties column is a Facts list and holds
 * attributes only (ids and client strings as `code` facts); links to other
 * pages go in `related`. A record's body is flat sections, never cards inside
 * cards.
 */
const DetailPage = React.forwardRef<HTMLDivElement, DetailPageProps>(
  (
    {
      state,
      meta,
      facts,
      relatedTitle = "Related",
      related,
      children,
      ...props
    },
    ref,
  ) => (
    <Page
      ref={ref}
      meta={
        state === undefined ? (
          meta
        ) : (
          <>
            <StatusBadge status={state} />
            {meta}
          </>
        )
      }
      {...props}
    >
      <div
        data-slot="detail-body"
        className={
          facts !== undefined && facts.length > 0
            ? "grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12"
            : "min-w-0"
        }
      >
        <div data-slot="detail-main" className="min-w-0 space-y-8">
          {children}
        </div>
        {facts !== undefined && facts.length > 0 ? (
          <aside
            data-slot="detail-facts"
            aria-label="Properties"
            className="order-first min-w-0 lg:order-last"
          >
            <Facts items={facts} />
          </aside>
        ) : null}
      </div>
      {hasNode(related) ? (
        <section data-slot="detail-related" className="min-w-0 space-y-3">
          <SectionHeader title={relatedTitle} />
          {related}
        </section>
      ) : null}
    </Page>
  ),
);
DetailPage.displayName = "DetailPage";

export { DetailPage };
export type { DetailPageProps };
