import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { Menu } from "lucide-react";

import { cn } from "../lib/utils";
import { Button } from "../primitives/button";
import { Page } from "./page";
import { Sheet, SheetClose } from "../primitives/sheet";

/**
 * The house app shell: a sticky full-width top bar with a hairline border
 * and a translucent blur, content constrained to a centered container.
 * Brand on the left, optional nav links beside it, account/actions right.
 */
const AppHeader = React.forwardRef<
  HTMLElement,
  React.ComponentProps<"header"> & {
    brand?: React.ReactNode;
    right?: React.ReactNode;
    /** Accessible name for the primary navigation landmark. */
    navLabel?: string;
    mobileNav?: React.ReactNode;
    mobileNavTitle?: React.ReactNode;
    /** `full` lifts the 1200px cap on the bar's content. */
    width?: "default" | "full";
  }
>(
  (
    {
      className,
      brand,
      right,
      navLabel = "Primary",
      mobileNav,
      mobileNavTitle,
      width,
      children,
      ...props
    },
    ref,
  ) => {
    const [mobileOpen, setMobileOpen] = React.useState(false);
    return (
      <>
        <header
          ref={ref}
          className={cn(
            "sticky top-0 z-20 border-b border-border-subtle bg-background/85 backdrop-blur-md backdrop-saturate-150",
            className,
          )}
          {...props}
        >
          <Page
            archetype="container"
            className={cn(
              "flex min-h-12 flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2 sm:px-6",
              width === "full" && "max-w-none",
            )}
          >
            {mobileNav ? (
              <button
                type="button"
                aria-label="Open navigation"
                aria-expanded={mobileOpen}
                className="relative -ml-2 flex size-8 touch:size-10 touch:tap-target items-center justify-center rounded-md text-muted-foreground transition-colors duration-fast hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
                onClick={() => setMobileOpen(true)}
              >
                <Menu aria-hidden="true" className="size-4" />
              </button>
            ) : null}
            {brand}
            {children ? (
              <nav
                aria-label={navLabel}
                className={cn(
                  "order-3 flex w-full items-center gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:order-none sm:w-auto",
                  mobileNav && "hidden lg:flex",
                )}
              >
                {children}
              </nav>
            ) : null}
            {right ? (
              <div className="ml-auto flex min-w-0 items-center gap-2 sm:gap-4">
                {right}
              </div>
            ) : null}
          </Page>
        </header>
        {mobileNav ? (
          <Sheet
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            side="left"
            title={mobileNavTitle ?? "Navigation"}
            className="w-[min(88vw,18rem)] bg-sidebar p-2"
          >
            <SheetClose />
            {mobileNavTitle ? (
              <div className="-mx-2 -mt-2 mb-2 flex h-12 items-center border-b border-border-subtle px-4 pr-12 text-ui font-semibold tracking-[-0.01em]">
                {mobileNavTitle}
              </div>
            ) : null}
            {/* Following a link inside the sheet (e.g. a client-side router
                link) should dismiss it, as a full page load would. */}
            {/* biome-ignore lint/a11y/noStaticElementInteractions: delegated close for links inside */}
            {/* biome-ignore lint/a11y/useKeyWithClickEvents: links fire click on Enter */}
            <div
              onClick={(event) => {
                if ((event.target as Element).closest("a[href]")) {
                  setMobileOpen(false);
                }
              }}
            >
              {mobileNav}
            </div>
          </Sheet>
        ) : null}
      </>
    );
  },
);
AppHeader.displayName = "AppHeader";

/**
 * Brand text for AppHeader with the house treatment. Use `asChild` to make it
 * a home link (e.g. wrapping a router `Link`).
 */
const AppHeaderBrand = React.forwardRef<
  HTMLSpanElement,
  React.ComponentProps<"span"> & { asChild?: boolean }
>(({ className, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "span";
  return (
    <Comp
      ref={ref}
      className={cn(
        "rounded-sm text-ui-lg font-semibold tracking-[-0.015em] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
      {...props}
    />
  );
});
AppHeaderBrand.displayName = "AppHeaderBrand";

/**
 * Nav item for AppHeader. Renders a button by default; use `asChild` to wrap
 * a router link. The active item gets the quiet pill treatment.
 */
const appHeaderLinkVariants = cva(
  "inline-flex h-7 touch:h-10 shrink-0 items-center whitespace-nowrap rounded-md px-2.5 text-ui font-medium transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
  {
    variants: {
      active: {
        true: "bg-accent text-foreground",
        false: "text-muted-foreground hover:bg-muted hover:text-foreground",
      },
    },
    defaultVariants: { active: false },
  },
);

const AppHeaderLink = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    active?: boolean;
    asChild?: boolean;
  }
>(
  (
    {
      className,
      active = false,
      asChild = false,
      disabled,
      onClick,
      onClickCapture,
      tabIndex,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : (props.type ?? "button")}
        disabled={asChild ? undefined : disabled}
        aria-disabled={asChild && disabled ? true : undefined}
        tabIndex={asChild && disabled ? -1 : tabIndex}
        data-active={active || undefined}
        aria-current={active ? "page" : undefined}
        data-slot="app-header-link"
        data-state={active ? "active" : "inactive"}
        className={cn(appHeaderLinkVariants({ active }), className)}
        onClickCapture={(event: React.MouseEvent<HTMLButtonElement>) => {
          if (asChild && disabled) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          onClickCapture?.(event);
        }}
        onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
          if (asChild && disabled) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          onClick?.(event);
        }}
        {...props}
      />
    );
  },
);
AppHeaderLink.displayName = "AppHeaderLink";

interface AppAccountMenuProps extends React.ComponentProps<"div"> {
  label?: React.ReactNode;
  signOutLabel?: React.ReactNode;
  onSignOut?: () => void;
  loading?: boolean;
}

/** Standard account treatment for the right side of an AppHeader. */
const AppAccountMenu = React.forwardRef<HTMLDivElement, AppAccountMenuProps>(
  (
    {
      label,
      signOutLabel = "Sign out",
      onSignOut,
      loading = false,
      className,
      children,
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      className={cn(
        "flex min-w-0 items-center gap-2 text-ui text-muted-foreground sm:gap-3",
        className,
      )}
      {...props}
    >
      {children}
      {label ? (
        <span className="hidden max-w-40 truncate xl:inline">{label}</span>
      ) : null}
      {onSignOut ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          loading={loading}
          onClick={onSignOut}
        >
          {signOutLabel}
        </Button>
      ) : null}
    </div>
  ),
);
AppAccountMenu.displayName = "AppAccountMenu";

export {
  AppAccountMenu,
  AppHeader,
  AppHeaderBrand,
  AppHeaderLink,
  appHeaderLinkVariants,
};
export type { AppAccountMenuProps };
