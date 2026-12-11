import * as React from "react";

import { Facts, type FactItem } from "../components/facts";
import { SectionHeader } from "../compositions/section-header";
import { AppPage, type AppPageProps } from "./app-page";

interface DetailPageProps extends AppPageProps {
  /** One entity's attributes (at most 12), beside the body from `lg` up. */
  facts?: FactItem[];
  /** Heading of the related section; defaults to "Related". */
  relatedTitle?: React.ReactNode;
  /** Links to other entities, always at the end of the page, never in the side column. */
  related?: React.ReactNode;
}

/**
 * The detail template: header, then the body next to a properties column,
 * then a related section at the end. The facts column holds attributes only;
 * links to other pages go in `related`.
 */
const DetailPage = React.forwardRef<HTMLElement, DetailPageProps>(
  (
    {
      facts,
      relatedTitle = "Related",
      related,
      layout = "canvas",
      rhythm,
      children,
      ...props
    },
    ref,
  ) => (
    <AppPage ref={ref} layout={layout} rhythm={rhythm ?? "default"} {...props}>
      <div
        data-slot="detail-body"
        className={
          facts?.length
            ? "grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12"
            : "min-w-0"
        }
      >
        <div data-slot="detail-main" className="min-w-0 space-y-8">
          {children}
        </div>
        {facts?.length ? (
          <aside
            data-slot="detail-facts"
            aria-label="Properties"
            className="order-first min-w-0 lg:order-last"
          >
            <Facts items={facts} />
          </aside>
        ) : null}
      </div>
      {related ? (
        <section data-slot="detail-related" className="min-w-0 space-y-3">
          <SectionHeader title={relatedTitle} />
          {related}
        </section>
      ) : null}
    </AppPage>
  ),
);
DetailPage.displayName = "DetailPage";

export { DetailPage };
export type { DetailPageProps };
