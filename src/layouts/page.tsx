import * as React from "react";
import { cva } from "class-variance-authority";

import { cn } from "../lib/utils";
import { PageStack, type PageRhythm } from "./page-stack";

type PageSize = "compact" | "standard" | "wide" | "fluid";
type PageLayout = "default" | "canvas" | "reading" | "full";
type PageArchetype =
  | "page"
  | "app"
  | "marketing"
  | "centered"
  | "auth"
  | "container";

const pageSizeClasses: Record<PageSize, string> = {
  compact: "max-w-3xl",
  standard: "max-w-4xl",
  wide: "max-w-(--gui-frame-width)",
  fluid: "max-w-[1400px]",
};

const pageLayoutClasses: Record<PageLayout, string> = {
  default: "max-w-[960px]",
  canvas: "max-w-(--gui-frame-width)",
  reading: "max-w-3xl",
  full: "max-w-none",
};

const pageVariants = cva("", {
  variants: {
    archetype: {
      page: "gui-page-aligned px-4 py-6 sm:px-6 sm:py-8",
      app: "gui-page-aligned px-4 py-6 sm:px-6 sm:py-8",
      marketing: "gui-page-aligned px-4 py-10 sm:px-6 sm:py-16",
      centered: "mx-auto w-full px-4 py-16 sm:py-24",
      auth: "flex min-h-dvh items-center justify-center bg-background px-4 py-12",
      container: "mx-auto w-full max-w-(--gui-frame-width)",
    },
    // The resolved max width; never a prop, see `Page` for what feeds it.
    measure: {
      none: "",
      ...pageSizeClasses,
      ...pageLayoutClasses,
      "width-sm": "max-w-sm",
      "width-md": "max-w-md",
    },
  },
  defaultVariants: { archetype: "page", measure: "none" },
});

type PageMeasure = NonNullable<Parameters<typeof pageVariants>[0]>["measure"];

interface PageProps extends React.ComponentProps<"main"> {
  /**
   * Which page template to render.
   * - `page` (default): left-aligned, padded route container, width from `size`.
   * - `app`: the application route container, width from `layout`.
   * - `marketing`: roomier editorial padding, width from `layout` or `size`.
   * - `centered`: narrow column for sign-in and focused tasks, from `width`.
   * - `auth`: full-viewport centred stage for an auth card.
   * - `container`: only the 1200px outer frame (a `div`, no padding, no stack).
   */
  archetype?: PageArchetype;
  /** Width preset for `page`, and for `marketing` (wins over `layout`). */
  size?: PageSize;
  /** Width preset for `app` (default `default`) and `marketing` (default `canvas`). */
  layout?: PageLayout;
  /** Vertical rhythm between the regions of `page`, `app` and `marketing`. */
  rhythm?: PageRhythm;
  /** Column width for `centered`. */
  width?: "sm" | "md";
}

function resolveMeasure(
  archetype: PageArchetype,
  { size, layout, width }: Pick<PageProps, "size" | "layout" | "width">,
): PageMeasure {
  switch (archetype) {
    case "page":
      return size ?? "standard";
    case "app":
      return layout ?? "default";
    case "marketing":
      return size ?? layout ?? "canvas";
    case "centered":
      return width === "md" ? "width-md" : "width-sm";
    default:
      return "none";
  }
}

/**
 * The one page wrapper. Everything that used to be its own component is an
 * `archetype` of it: pick the template, then size, layout and rhythm as props.
 */
const Page = React.forwardRef<HTMLElement, PageProps>(
  (
    {
      archetype = "page",
      size,
      layout,
      rhythm,
      width,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const classes = cn(
      pageVariants({
        archetype,
        measure: resolveMeasure(archetype, { size, layout, width }),
      }),
      className,
    );
    if (archetype === "container") {
      return (
        <div
          ref={ref as React.Ref<HTMLDivElement>}
          data-slot="page"
          data-archetype={archetype}
          className={classes}
          {...(props as React.ComponentProps<"div">)}
        >
          {children}
        </div>
      );
    }
    const stacked =
      archetype === "page" || archetype === "app" || archetype === "marketing";
    return (
      <main
        ref={ref}
        data-slot="page"
        data-archetype={archetype}
        data-layout={
          archetype === "app"
            ? (layout ?? "default")
            : archetype === "marketing"
              ? (layout ?? "canvas")
              : undefined
        }
        className={classes}
        {...props}
      >
        {stacked ? <PageStack rhythm={rhythm}>{children}</PageStack> : children}
      </main>
    );
  },
);
Page.displayName = "Page";

export { Page, pageLayoutClasses, pageSizeClasses, pageVariants };
export type { PageArchetype, PageLayout, PageProps, PageSize };
