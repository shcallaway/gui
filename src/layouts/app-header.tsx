import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { Menu } from "lucide-react";

import { cn } from "../lib/utils";
import { Avatar } from "../primitives/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../primitives/dropdown-menu";
import { Page } from "./page";
import { Sheet, SheetClose } from "../primitives/sheet";

const useIsoLayoutEffect =
  typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

/**
 * Whether the nav fits on one row beside the brand and the account. The
 * header never wraps: when the links do not fit, they move into the sheet.
 * `null` until measured, so server HTML uses the breakpoint fallback.
 */
function useNavFits(
  row: React.RefObject<HTMLElement | null>,
  nav: React.RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  const [fits, setFits] = React.useState<boolean | null>(null);
  useIsoLayoutEffect(() => {
    const rowEl = row.current;
    const navEl = nav.current;
    if (!enabled || !rowEl || !navEl) return;
    const measure = () => {
      const style = getComputedStyle(rowEl);
      const gap = Number.parseFloat(style.columnGap) || 0;
      const padding =
        (Number.parseFloat(style.paddingLeft) || 0) +
        (Number.parseFloat(style.paddingRight) || 0);
      let others = 0;
      let count = 0;
      for (const child of Array.from(rowEl.children) as HTMLElement[]) {
        if (child === navEl || child.dataset.slot === "app-header-menu") {
          continue;
        }
        if (getComputedStyle(child).position === "absolute") continue;
        others += child.getBoundingClientRect().width;
        count += 1;
      }
      const available = rowEl.clientWidth - padding - others - gap * count;
      setFits(navEl.scrollWidth <= available);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(rowEl);
    observer.observe(navEl);
    return () => observer.disconnect();
  }, [enabled]);
  return fits;
}

/**
 * The house app bar: sticky, translucent, one row at every width. Brand on
 * the left, nav links beside it, account on the right. Its width is the app's
 * frame (`--gui-frame-width`, set by `AppFrame frame`), the same value every
 * page reads, so the brand and the page title share one left edge and the
 * account shares the page's right edge. When the links do not fit beside the
 * brand and the account, they move into the menu sheet (a fit check, not a
 * breakpoint), so adding a tab can never wrap the bar.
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
      children,
      ...props
    },
    ref,
  ) => {
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const rowRef = React.useRef<HTMLDivElement>(null);
    const menuRef = React.useRef<HTMLButtonElement>(null);
    const mobileNavId = React.useId();
    const navRef = React.useRef<HTMLElement>(null);
    const collapsible = Boolean(mobileNav && children);
    const fits = useNavFits(rowRef, navRef, collapsible);
    // Before the first measurement (server HTML), fall back to the breakpoint.
    const collapsed = collapsible ? (fits === null ? undefined : !fits) : false;
    // No header tabs (a sidebar app): the menu stands in for the sidebar
    // below `lg`. With tabs: shown exactly when they do not fit.
    const showMenu = mobileNav
      ? !children || collapsed === undefined
        ? "fallback"
        : collapsed
      : false;
    return (
      <>
        <header
          ref={ref}
          data-slot="app-header"
          className={cn(
            // clip-x: the hidden, measuring copy of the tabs never widens the page.
            "sticky top-0 z-20 overflow-x-clip border-b border-border-subtle bg-background/85 backdrop-blur-md backdrop-saturate-150",
            className,
          )}
          {...props}
        >
          <Page
            ref={rowRef}
            archetype="container"
            className="relative flex h-12 touch:h-14 flex-nowrap items-center gap-3 px-4 sm:px-6"
          >
            {brand ? (
              <div
                data-slot="app-header-brand"
                className="flex min-w-0 shrink items-center"
              >
                {brand}
              </div>
            ) : null}
            {showMenu ? (
              <button
                type="button"
                ref={menuRef}
                data-slot="app-header-menu"
                aria-label="Open navigation"
                aria-haspopup="dialog"
                aria-expanded={mobileOpen}
                aria-controls={mobileOpen ? mobileNavId : undefined}
                className={cn(
                  "relative flex size-8 shrink-0 touch:size-10 touch:tap-target items-center justify-center rounded-md text-muted-foreground transition-colors duration-fast hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  showMenu === "fallback" && "lg:hidden",
                )}
                onClick={() => setMobileOpen(true)}
              >
                <Menu aria-hidden="true" className="size-4" />
              </button>
            ) : null}
            {children ? (
              <nav
                ref={navRef}
                aria-label={navLabel}
                aria-hidden={collapsed === true ? true : undefined}
                className={cn(
                  "flex items-center gap-0.5",
                  collapsible
                    ? "w-max shrink-0"
                    : "min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                  collapsed === true &&
                    "pointer-events-none invisible absolute left-0 top-0",
                  collapsed === undefined && "max-lg:invisible max-lg:absolute",
                )}
              >
                {children}
              </nav>
            ) : null}
            {right ? (
              <div
                data-slot="app-header-account"
                className="ml-auto flex shrink-0 items-center gap-2"
              >
                {right}
              </div>
            ) : null}
          </Page>
        </header>
        {mobileNav ? (
          <Sheet
            id={mobileNavId}
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            side="left"
            onCloseAutoFocus={(event) => {
              if (!menuRef.current?.getClientRects().length) return;
              event.preventDefault();
              menuRef.current.focus();
            }}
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

interface AppAccountMenuProps
  extends Omit<React.ComponentProps<"button">, "children"> {
  /** Who is signed in, usually the email. Shown inside the menu, never in the bar. */
  label?: React.ReactNode;
  /** Plain-text name for the avatar initials when `label` is not a string. */
  name?: string;
  signOutLabel?: React.ReactNode;
  onSignOut?: () => void;
  loading?: boolean;
  /** Extra menu items (DropdownMenuItem) above Sign out. */
  children?: React.ReactNode;
}

/**
 * The account control for the right side of an AppHeader: one fixed-size
 * avatar button that opens a menu holding the email and Sign out. Its width
 * does not depend on the email, so the bar never wraps however long it is.
 */
const AppAccountMenu = React.forwardRef<HTMLButtonElement, AppAccountMenuProps>(
  (
    {
      label,
      name,
      signOutLabel = "Sign out",
      onSignOut,
      loading = false,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const initialsFrom =
      name ?? (typeof label === "string" ? label : "Account");
    return (
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <button
            ref={ref}
            type="button"
            data-slot="app-account-menu"
            aria-label="Account"
            className={cn(
              "relative flex size-8 touch:size-10 touch:tap-target items-center justify-center rounded-full transition-colors duration-fast hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              className,
            )}
            {...props}
          >
            <Avatar
              name={initialsFrom.split("@")[0] ?? initialsFrom}
              size={24}
            />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          aria-label="Account"
          className="min-w-56 max-w-72"
        >
          {label ? (
            <DropdownMenuLabel className="truncate font-normal text-muted-foreground">
              {label}
            </DropdownMenuLabel>
          ) : null}
          {children}
          {onSignOut ? (
            <>
              {label || children ? <DropdownMenuSeparator /> : null}
              <DropdownMenuItem disabled={loading} onSelect={() => onSignOut()}>
                {signOutLabel}
              </DropdownMenuItem>
            </>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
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
