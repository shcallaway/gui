import { cva } from "class-variance-authority";
import * as React from "react";

import { hasNode, isPresent } from "../lib/present";
import { cn } from "../lib/utils";
import { SectionDescription } from "./section-description";

/** The section heading's type. */
const sectionTitleVariants = cva(
  "min-w-0 text-base font-semibold tracking-tight [overflow-wrap:anywhere]",
);

type SectionHeaderProps = Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  /** The one optional link beside the title ("See all"), in a fixed slot. */
  link?: { label: string; href?: string; to?: string };
  /** Component that renders `to` links (e.g. React Router's `Link`). */
  linkAs?: React.ElementType;
  /** Heading level of `title`. */
  level?: 2 | 3 | 4;
};

/**
 * Head of a PageSection: a heading, an optional description and actions on
 * the right. Pass `title`/`description`/`actions`, or compose children.
 */
const SectionHeader = React.forwardRef<HTMLDivElement, SectionHeaderProps>(
  (
    {
      className,
      title,
      description,
      actions,
      link,
      linkAs,
      level = 2,
      children,
      ...props
    },
    ref,
  ) => {
    const Heading = `h${level}` as const;
    return (
      <div
        ref={ref}
        data-slot="section-header"
        className={cn(
          // Actions stay beside the title while both fit and wrap under it only when
          // the text needs the room: a "See all" link never gets its own line.
          "flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-2",
          className,
        )}
        {...props}
      >
        <div
          data-slot="section-header-text"
          className="min-w-0 flex-[1_1_16rem] space-y-1"
        >
          {isPresent(title) ? (
            <Heading className={sectionTitleVariants()}>{title}</Heading>
          ) : null}
          {isPresent(description) ? (
            <SectionDescription>{description}</SectionDescription>
          ) : null}
          {children}
        </div>
        {isPresent(link) ? (
          <div data-slot="section-header-link" className="shrink-0 text-sm">
            {(() => {
              const Link = linkAs ?? "a";
              return (
                <Link
                  {...(isPresent(linkAs)
                    ? { to: link.to ?? link.href }
                    : { href: link.href ?? link.to })}
                  className="text-primary underline-offset-4 hover:underline"
                >
                  {link.label}
                </Link>
              );
            })()}
          </div>
        ) : null}
        {hasNode(actions) ? (
          <div
            data-slot="section-header-actions"
            className="flex shrink-0 flex-wrap items-center gap-2"
          >
            {actions}
          </div>
        ) : null}
      </div>
    );
  },
);
SectionHeader.displayName = "SectionHeader";

export { SectionHeader, sectionTitleVariants };
export type { SectionHeaderProps };
