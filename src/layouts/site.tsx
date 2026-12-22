import * as React from "react";

import { hasNode } from "../lib/present";
import { cn } from "../lib/utils";

const gutter = "mx-auto w-full max-w-5xl px-4 sm:px-6";

interface SiteHeaderProps extends React.ComponentProps<"header"> {
  /** The site name or logo; usually a link home. */
  brand: React.ReactNode;
  /** Top-level links (a few `<a>`s); they stay in one row. */
  children?: React.ReactNode;
  /** The right edge: one action, such as a Button. */
  actions?: React.ReactNode;
}

/**
 * The content-site header (shadcn's marketing blocks): brand on the left,
 * a few links, one action on the right. For public sites and blogs; apps use
 * AppShell.
 */
const SiteHeader = React.forwardRef<HTMLElement, SiteHeaderProps>(
  ({ brand, actions, className, children, ...props }, ref) => (
    <header
      ref={ref}
      data-slot="site-header"
      className={cn(
        "sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        className,
      )}
      {...props}
    >
      <div className={cn(gutter, "flex h-14 items-center gap-6")}>
        <div className="shrink-0 font-semibold tracking-tight">{brand}</div>
        <nav
          aria-label="Site"
          className="flex min-w-0 flex-1 items-center gap-4 overflow-x-auto text-sm text-muted-foreground [&_a:hover]:text-foreground"
        >
          {children}
        </nav>
        {hasNode(actions) ? <div className="shrink-0">{actions}</div> : null}
      </div>
    </header>
  ),
);
SiteHeader.displayName = "SiteHeader";

/** The content-site footer: one muted line of copy and links. */
const SiteFooter = React.forwardRef<
  HTMLElement,
  React.ComponentProps<"footer">
>(({ className, children, ...props }, ref) => (
  <footer
    ref={ref}
    data-slot="site-footer"
    className={cn("mt-auto border-t", className)}
    {...props}
  >
    <div
      className={cn(
        gutter,
        "flex flex-wrap items-center justify-between gap-2 py-6 text-sm text-muted-foreground",
      )}
    >
      {children}
    </div>
  </footer>
));
SiteFooter.displayName = "SiteFooter";

/**
 * The content site: header, one page column, footer at the bottom of the
 * viewport on short pages. Put `SitePage` (or `DocsPage`) inside.
 */
const SiteShell = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    header?: React.ReactNode;
    footer?: React.ReactNode;
  }
>(({ header, footer, className, children, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="site-shell"
    className={cn("flex min-h-svh flex-col bg-background", className)}
    {...props}
  >
    {header}
    <main className="flex-1">{children}</main>
    {footer}
  </div>
));
SiteShell.displayName = "SiteShell";

/** The page column of a content site. */
const SitePage = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="site-page"
      className={cn(gutter, "flex flex-col gap-10 py-10 sm:py-14", className)}
      {...props}
    />
  ),
);
SitePage.displayName = "SitePage";

export { SiteFooter, SiteHeader, SitePage, SiteShell };
export type { SiteHeaderProps };
