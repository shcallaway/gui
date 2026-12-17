import type * as React from "react";

import { cn } from "../lib/utils";
import { PageHeader } from "../components/page-header";
import {
  BreadcrumbCurrent,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
  Breadcrumbs,
} from "../primitives/breadcrumbs";
import { TextLink } from "../primitives/typography";

/** One step of a page's trail. The last one is the current page and has no link. */
interface PageCrumb {
  label: React.ReactNode;
  href?: string;
}

/** What the page templates share above their body: trail, title block, tabs. */
interface PageTopProps extends Omit<React.ComponentProps<"header">, "title"> {
  /** A linked trail (org / section / item). Every segment but the last links. */
  breadcrumbs?: PageCrumb[];
  /** Renders each breadcrumb link, e.g. React Router's `Link` (gets `to`). */
  linkAs?: React.ElementType;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /**
   * Buttons and menus that act on the whole page; beside the title from `sm`
   * up. Only things you can press: a status, badge or mode indicator is not
   * an action (gui-check E13), it goes in `meta`. Actions on one item sit on
   * that item; actions on one section sit in its SectionHeader.
   */
  actions?: React.ReactNode;
  /**
   * The page's status slot: one line under the title holding the page's
   * state (a `StatusLine` or `Badge`), an updated time, an owner.
   */
  meta?: React.ReactNode;
  /** A TabsList or nav that switches views of this same page. */
  tabs?: React.ReactNode;
  /** Context for the whole page that belongs with the header: a report's window and headline numbers. */
  lead?: React.ReactNode;
}

/**
 * The top of every app-archetype page: a linked breadcrumb, the title block
 * with actions, one metadata line and the tabs. Internal to the page
 * templates, which expose the same props; it is not exported from the package.
 */
function PageTop({
  breadcrumbs,
  linkAs: LinkAs,
  title,
  description,
  actions,
  meta,
  tabs,
  lead,
  className,
  ...props
}: PageTopProps) {
  return (
    <header
      data-slot="page-top"
      className={cn("flex min-w-0 flex-col gap-3", className)}
      {...props}
    >
      {breadcrumbs?.length ? (
        <Breadcrumbs>
          <BreadcrumbList>
            {breadcrumbs.map((crumb, index) => {
              const last = index === breadcrumbs.length - 1;
              return (
                <BreadcrumbItem key={index}>
                  {last || !crumb.href ? (
                    <BreadcrumbCurrent>{crumb.label}</BreadcrumbCurrent>
                  ) : LinkAs ? (
                    <TextLink asChild muted className="font-normal">
                      <LinkAs to={crumb.href} href={crumb.href}>
                        {crumb.label}
                      </LinkAs>
                    </TextLink>
                  ) : (
                    <TextLink muted href={crumb.href} className="font-normal">
                      {crumb.label}
                    </TextLink>
                  )}
                  {last ? null : <BreadcrumbSeparator />}
                </BreadcrumbItem>
              );
            })}
          </BreadcrumbList>
        </Breadcrumbs>
      ) : null}
      {title != null || description != null || actions ? (
        <PageHeader title={title} description={description} actions={actions} />
      ) : null}
      {meta ? (
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-ui text-muted-foreground">
          {meta}
        </div>
      ) : null}
      {tabs}
      {lead ? <div className="mt-3 min-w-0">{lead}</div> : null}
    </header>
  );
}

export { PageTop };
export type { PageCrumb, PageTopProps };
