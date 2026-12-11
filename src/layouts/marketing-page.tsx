import * as React from "react";

import { cn } from "../lib/utils";
import { PageDescription, PageTitle } from "../primitives/typography";
import { Page, type PageProps } from "./page";

interface MarketingPageProps
  extends Omit<PageProps, "archetype" | "width" | "title"> {
  /**
   * One short line above the title naming the page's subject. The only place
   * on a site an eyebrow belongs; leave it out when the title already says it.
   */
  eyebrow?: React.ReactNode;
  /** The page's one h1. */
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** The hero's actions: one primary, at most one secondary. */
  actions?: React.ReactNode;
  /** Art or a product shot under the hero text. */
  media?: React.ReactNode;
}

/**
 * The marketing page template: an optional hero (eyebrow, title, description,
 * actions, media) followed by the page's sections, which are `PageSection`s
 * with a `SectionHeader`. Without hero props it is the `marketing` archetype
 * of `Page`, unchanged.
 */
const MarketingPage = React.forwardRef<HTMLElement, MarketingPageProps>(
  (
    { eyebrow, title, description, actions, media, rhythm, children, ...props },
    ref,
  ) => {
    const hasHero =
      eyebrow || title != null || description != null || actions || media;
    return (
      <Page
        ref={ref}
        {...props}
        rhythm={hasHero ? (rhythm ?? "relaxed") : rhythm}
        archetype="marketing"
      >
        {hasHero ? (
          <header
            data-slot="marketing-hero"
            className="flex min-w-0 flex-col gap-6"
          >
            <div className="flex min-w-0 max-w-2xl flex-col gap-3">
              {eyebrow ? (
                <p className="text-ui font-medium text-muted-foreground">
                  {eyebrow}
                </p>
              ) : null}
              {title != null ? (
                <PageTitle className="text-3xl tracking-[-0.03em] text-balance sm:text-4xl">
                  {title}
                </PageTitle>
              ) : null}
              {description != null ? (
                <PageDescription
                  className={cn("text-base leading-relaxed sm:text-lg")}
                >
                  {description}
                </PageDescription>
              ) : null}
            </div>
            {actions ? (
              <div className="flex flex-wrap items-center gap-2">{actions}</div>
            ) : null}
            {media}
          </header>
        ) : null}
        {children}
      </Page>
    );
  },
);
MarketingPage.displayName = "MarketingPage";

export { MarketingPage };
export type { MarketingPageProps };
