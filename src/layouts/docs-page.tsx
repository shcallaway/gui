import type { PlainProps } from "../lib/utils";
import * as React from "react";

import { PageHeader } from "../components/page-header";
import { Prose } from "../compositions/prose";
import { hasNode } from "../lib/present";
import { cn } from "../lib/utils";
import { SitePage } from "./site";

interface DocsTocItem {
  /** Id of the heading on this page. */
  id: string;
  title: React.ReactNode;
}

interface DocsPageLink {
  label: React.ReactNode;
  href: string;
}

interface DocsPageProps extends Omit<PlainProps<"div">, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Header actions; at most one primary. */
  actions?: React.ReactNode;
  /** One plain line under the header: an updated date, a status badge. */
  meta?: React.ReactNode;
  /**
   * In-page index. Anchors to headings on this page only, never links to
   * other pages. Shown from three entries up; it sits above the content on a
   * phone and in a sticky right column from `lg`.
   */
  toc?: readonly DocsTocItem[];
  /** Neighbouring pages, shown after the content. */
  previous?: DocsPageLink;
  next?: DocsPageLink;
  /** Set to `false` to lay the content out yourself instead of in `Prose`. */
  prose?: boolean;
  /** After the pager: feedback, edit link, last-updated line. */
  footer?: React.ReactNode;
}

/**
 * Documentation page template (a content-site page, inside SiteShell or none): header (title, description, actions), the
 * content as long-form `Prose`, an optional table of contents, previous/next
 * links and a footer. The `/html` `renderDocsPage` renders the same layout
 * for servers without React.
 */
const DocsPage = React.forwardRef<HTMLDivElement, DocsPageProps>(
  (
    {
      title,
      description,
      actions,
      meta,
      toc,
      previous,
      next,
      prose = true,
      footer,
      children,
      ...props
    },
    ref,
  ) => {
    const showToc = (toc?.length ?? 0) >= 3;
    return (
      <SitePage ref={ref} className={className} {...props}>
        <div data-slot="docs-page-header" className="min-w-0 space-y-3">
          <PageHeader
            title={title}
            description={description}
            action={actions}
          />
          {hasNode(meta) ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-ui text-muted-foreground">
              {meta}
            </div>
          ) : null}
        </div>
        <div
          data-slot="docs-page-body"
          className={cn(
            "grid min-w-0 gap-8",
            showToc &&
              "lg:grid-cols-[minmax(0,44rem)_13rem] lg:justify-between",
          )}
        >
          <div className="min-w-0">
            {prose ? <Prose>{children}</Prose> : children}
            {previous || next ? (
              <nav
                aria-label="Pages"
                className="mt-12 grid gap-3 sm:grid-cols-2"
              >
                {previous ? (
                  <a
                    href={previous.href}
                    className="flex min-w-0 flex-col gap-0.5 rounded-lg border border-border px-4 py-3 text-foreground no-underline transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <small className="text-xs text-muted-foreground">
                      Previous
                    </small>
                    <strong className="font-medium [overflow-wrap:anywhere]">
                      {previous.label}
                    </strong>
                  </a>
                ) : null}
                {next ? (
                  <a
                    href={next.href}
                    className="flex min-w-0 flex-col gap-0.5 rounded-lg border border-border px-4 py-3 text-right text-foreground no-underline transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:col-start-2"
                  >
                    <small className="text-xs text-muted-foreground">
                      Next
                    </small>
                    <strong className="font-medium [overflow-wrap:anywhere]">
                      {next.label}
                    </strong>
                  </a>
                ) : null}
              </nav>
            ) : null}
            {hasNode(footer) ? (
              <div className="mt-8 text-ui text-muted-foreground">{footer}</div>
            ) : null}
          </div>
          {showToc ? (
            <aside
              data-slot="docs-page-toc"
              className="order-first min-w-0 lg:order-last"
            >
              <nav
                aria-label="On this page"
                className="text-ui lg:sticky lg:top-20"
              >
                <p className="mb-2 text-xs font-medium text-faint">
                  On this page
                </p>
                <ol className="grid gap-1">
                  {toc?.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block rounded-sm py-0.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>
          ) : null}
        </div>
      </SitePage>
    );
  },
);
DocsPage.displayName = "DocsPage";

export { DocsPage };
export type { DocsPageLink, DocsPageProps, DocsTocItem };
