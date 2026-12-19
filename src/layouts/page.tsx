import * as React from "react";
import { cva } from "class-variance-authority";

import { cn } from "../lib/utils";
import { PageStack, type PageRhythm } from "./page-stack";

type PageArchetype =
  | "page"
  | "app"
  | "marketing"
  | "centered"
  | "auth"
  | "container";

/**
 * Every framed page fills the frame. The frame width is chosen once per app
 * (`AppFrame frame`), and the header reads the same value, so a page can never
 * be narrower than its header. Components cap their own measure: text and
 * forms stay at reading width, lists, tables, code and grids fill the frame.
 */
const framed = "mx-auto w-full max-w-(--gui-frame-width)";

const pageVariants = cva("", {
  variants: {
    archetype: {
      page: cn(framed, "px-4 py-6 sm:px-6 sm:py-8"),
      app: cn(framed, "px-4 py-6 sm:px-6 sm:py-8"),
      marketing: cn(framed, "px-4 py-10 sm:px-6 sm:py-16"),
      centered: "mx-auto w-full px-4 py-16 sm:py-24",
      auth: "flex min-h-dvh items-center justify-center bg-background px-4 py-12",
      container: framed,
    },
    // Only the centered column has a width of its own.
    measure: {
      none: "",
      "width-sm": "max-w-sm",
      "width-md": "max-w-md",
    },
  },
  defaultVariants: { archetype: "page", measure: "none" },
});

interface PageProps extends React.ComponentProps<"main"> {
  /**
   * Which page template to render.
   * - `page` (default) and `app`: the route container; fills the frame.
   * - `marketing`: roomier editorial padding; fills the frame.
   * - `centered`: narrow column for a focused task, from `width`.
   * - `auth`: full-viewport centred stage for an auth card.
   * - `container`: only the frame (a `div`, no padding, no stack).
   */
  archetype?: PageArchetype;
  /** Vertical rhythm between the regions of `page`, `app` and `marketing`. */
  rhythm?: PageRhythm;
  /** Column width for `centered`. */
  width?: "sm" | "md";
}

/**
 * The one page wrapper. Everything that used to be its own component is an
 * `archetype` of it. There is no width choice per page: see `AppFrame frame`.
 */
const Page = React.forwardRef<HTMLElement, PageProps>(
  (
    { archetype = "page", rhythm, width, className, children, ...props },
    ref,
  ) => {
    const classes = cn(
      pageVariants({
        archetype,
        measure:
          archetype === "centered"
            ? width === "md"
              ? "width-md"
              : "width-sm"
            : "none",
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
        className={classes}
        {...props}
      >
        {stacked ? <PageStack rhythm={rhythm}>{children}</PageStack> : children}
      </main>
    );
  },
);
Page.displayName = "Page";

export { Page, pageVariants };
export type { PageArchetype, PageProps };
