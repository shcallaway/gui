import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";

import { cva } from "class-variance-authority";

import { cn } from "../lib/utils";
import { Page } from "./page";

/**
 * The two frame widths. `tool` (960px) for forms, queues, settings and
 * reading; `data` (1200px) for apps whose main pages are tables or grids.
 */
type AppFrameWidth = "tool" | "data";

const AppShellFrame = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    header: React.ReactNode;
    sidebar?: React.ReactNode;
    /** The app's one frame width, shared by the header and every page. */
    frame?: AppFrameWidth;
  }
>(({ className, header, sidebar, frame = "tool", children, ...props }, ref) => (
  <div
    ref={ref}
    data-frame={frame}
    data-sidebar={sidebar ? "" : undefined}
    className={cn("flex min-h-dvh flex-col bg-background", className)}
    {...props}
  >
    {header}
    <Page
      archetype="container"
      data-slot="app-content-frame"
      className="flex min-h-0 flex-1"
    >
      {sidebar ? (
        <aside className="hidden w-(--gui-sidebar-width) shrink-0 border-r border-border-subtle bg-sidebar lg:block">
          {sidebar}
        </aside>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </Page>
  </div>
));
AppShellFrame.displayName = "AppShellFrame";

const AppSidebar = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("space-y-5 px-2 py-3", className)} {...props} />
));
AppSidebar.displayName = "AppSidebar";

const AppSidebarSection = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("space-y-px", className)} {...props} />
));
AppSidebarSection.displayName = "AppSidebarSection";

const AppSidebarLabel = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "px-2.5 pb-1.5 text-2xs font-medium uppercase leading-4 tracking-[0.08em] text-muted-foreground",
      className,
    )}
    {...props}
  />
));
AppSidebarLabel.displayName = "AppSidebarLabel";

/** One navigation definition that lays out vertically in a mobile sheet and horizontally in the desktop header. */
const AppNav = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex flex-col gap-px lg:flex-row lg:gap-0.5", className)}
      {...props}
    />
  ),
);
AppNav.displayName = "AppNav";

const appSidebarLinkVariants = cva(
  // 32px row: 13px/16px medium label + py-2.
  "relative flex min-w-0 items-center gap-2 rounded-md px-2.5 py-2 touch:min-h-11 text-ui leading-4 font-medium transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4",
  {
    variants: {
      active: {
        true: "bg-accent text-accent-foreground before:absolute before:inset-y-2 before:left-0 before:w-0.5 before:rounded-full before:bg-primary [&_[data-slot=sidebar-icon]]:text-primary",
        false: "text-muted-foreground hover:bg-muted hover:text-foreground",
      },
    },
    defaultVariants: { active: false },
  },
);

const AppSidebarLink = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    active?: boolean;
    asChild?: boolean;
    icon?: React.ReactNode;
    trailing?: React.ReactNode;
  }
>(
  (
    {
      active = false,
      asChild = false,
      icon,
      trailing,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "a";
    return (
      <Comp
        ref={ref}
        data-active={active || undefined}
        aria-current={active ? "page" : undefined}
        data-slot="app-sidebar-link"
        data-state={active ? "active" : "inactive"}
        className={cn(appSidebarLinkVariants({ active }), className)}
        {...props}
      >
        {icon ? (
          <span
            data-slot="sidebar-icon"
            className="flex size-4 shrink-0 items-center justify-center"
          >
            {icon}
          </span>
        ) : null}
        <Slottable>{children}</Slottable>
        {trailing ? (
          <span className="ml-auto shrink-0 text-xs font-normal tabular-nums text-muted-foreground">
            {trailing}
          </span>
        ) : null}
      </Comp>
    );
  },
);
AppSidebarLink.displayName = "AppSidebarLink";

export type { AppFrameWidth };
export {
  AppNav,
  AppShellFrame,
  AppSidebar,
  AppSidebarLabel,
  AppSidebarLink,
  appSidebarLinkVariants,
  AppSidebarSection,
};
