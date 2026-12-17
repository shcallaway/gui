import * as React from "react";

import { Badge } from "../primitives/badge";
import { AppHeader, AppHeaderLink } from "./app-header";
import { AppRouteContext } from "../lib/app-route";
import {
  type AppFrameWidth,
  AppNav,
  AppShellFrame,
  AppSidebar,
  AppSidebarLabel,
  AppSidebarLink,
  AppSidebarSection,
} from "./app-shell";

/** One destination in the app's navigation. */
interface AppNavItem {
  /** Stable key; defaults to `to`, then `href`, then the position. */
  key?: string;
  label: React.ReactNode;
  /** Router destination, handed to `linkAs` as `to`. */
  to?: string;
  /** Plain destination, handed to `linkAs` (or `<a>`) as `href`. */
  href?: string;
  /** Sidebar and sheet only. */
  icon?: React.ReactNode;
  /** A count or short status: trailing in the sidebar, a small badge in the header. */
  badge?: React.ReactNode;
  /** Passed to `linkAs` as `end` (React Router's NavLink exact match). */
  end?: boolean;
  /** Overrides `isActive` for this item. */
  active?: boolean;
  disabled?: boolean;
}

/** A labelled run of items in the sidebar and the sheet. The header ignores the label. */
interface AppNavGroup {
  label?: React.ReactNode;
  items: AppNavItem[];
}

type AppNavEntry = AppNavItem | AppNavGroup;

interface AppFrameProps extends Omit<React.ComponentProps<"div">, "title"> {
  brand: React.ReactNode;
  /**
   * The navigation as data. One list renders the desktop header links (or the
   * sidebar, see `navPlacement`) and the phone sheet, so an app writes its nav
   * once. A `navigation`, `mobileNavigation` or `sidebar` node you pass
   * replaces the part it names.
   */
  nav?: AppNavEntry[];
  /** Router pathname for exact top-level matching (supply for SSR or non-browser routers). */
  currentPath?: string;
  /** Component that renders each link, e.g. React Router's `NavLink`. Defaults to `<a>`. */
  linkAs?: React.ElementType;
  /** Which item is current. Defaults to each item's `active`. */
  isActive?: (item: AppNavItem) => boolean;
  /** Where `nav` shows on desktop. The phone sheet always holds it. */
  navPlacement?: "header" | "sidebar";
  navigation?: React.ReactNode;
  mobileNavigation?: React.ReactNode;
  mobileNavTitle?: React.ReactNode;
  account?: React.ReactNode;
  sidebar?: React.ReactNode;
  navLabel?: string;
  /**
   * The app's one frame width, chosen once: the header and every page share
   * it, so pages cannot pick a width of their own. `tool` (960px, default)
   * for forms, queues, settings, docs and reading; `data` (1200px) for apps
   * whose main pages are tables or image grids.
   */
  frame?: AppFrameWidth;
}

function toGroups(nav: AppNavEntry[]): AppNavGroup[] {
  const groups: AppNavGroup[] = [];
  let loose: AppNavGroup | null = null;
  for (const entry of nav) {
    if ("items" in entry) {
      groups.push(entry);
      loose = null;
      continue;
    }
    if (!loose) {
      loose = { items: [] };
      groups.push(loose);
    }
    loose.items.push(entry);
  }
  return groups;
}

function renderLink(
  item: AppNavItem,
  LinkAs: React.ElementType | undefined,
  children: React.ReactNode,
) {
  if (!LinkAs) return <a href={item.href ?? item.to}>{children}</a>;
  return (
    <LinkAs to={item.to} href={item.href} end={item.end}>
      {children}
    </LinkAs>
  );
}

function itemKey(item: AppNavItem, index: number) {
  return item.key ?? item.to ?? item.href ?? String(index);
}

function HeaderNav({
  groups,
  linkAs,
  isActive,
}: {
  groups: AppNavGroup[];
  linkAs?: React.ElementType;
  isActive: (item: AppNavItem) => boolean;
}) {
  return (
    // Always one row: the header decides by measuring whether it fits.
    <AppNav className="flex-row flex-nowrap gap-0.5">
      {groups
        .flatMap((group) => group.items)
        .map((item, index) => (
          <AppHeaderLink
            key={itemKey(item, index)}
            asChild
            active={isActive(item)}
            disabled={item.disabled}
          >
            {renderLink(
              item,
              linkAs,
              <>
                {item.label}
                {item.badge != null ? (
                  React.isValidElement(item.badge) &&
                  item.badge.type === Badge ? (
                    <span className="ml-1.5 inline-flex">{item.badge}</span>
                  ) : (
                    <Badge variant="secondary" size="sm" className="ml-1.5">
                      {item.badge}
                    </Badge>
                  )
                ) : null}
              </>,
            )}
          </AppHeaderLink>
        ))}
    </AppNav>
  );
}

function SidebarNav({
  groups,
  linkAs,
  isActive,
  className,
}: {
  groups: AppNavGroup[];
  linkAs?: React.ElementType;
  isActive: (item: AppNavItem) => boolean;
  className?: string;
}) {
  return (
    <AppSidebar className={className}>
      {groups.map((group, groupIndex) => (
        <AppSidebarSection key={groupIndex}>
          {group.label ? (
            <AppSidebarLabel>{group.label}</AppSidebarLabel>
          ) : null}
          {group.items.map((item, index) => (
            <AppSidebarLink
              key={itemKey(item, index)}
              asChild
              active={isActive(item)}
              icon={item.icon}
              trailing={item.badge}
              aria-disabled={item.disabled || undefined}
            >
              {renderLink(item, linkAs, item.label)}
            </AppSidebarLink>
          ))}
        </AppSidebarSection>
      ))}
    </AppSidebar>
  );
}

/**
 * Complete house application frame. It keeps header, navigation, sidebar, and
 * page gutters on one responsive contract instead of asking every app to
 * recreate the shell. Pass `nav` to describe the navigation once; the node
 * props (`navigation`, `mobileNavigation`, `sidebar`) still work and win.
 */
const AppFrame = React.forwardRef<HTMLDivElement, AppFrameProps>(
  (
    {
      brand,
      nav,
      currentPath,
      linkAs,
      isActive,
      navPlacement = "header",
      navigation: navigationProp,
      mobileNavigation: mobileNavigationProp,
      mobileNavTitle,
      account,
      sidebar: sidebarProp,
      navLabel,
      frame = "tool",
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const groups = nav ? toGroups(nav) : null;
    const active = (item: AppNavItem) =>
      item.active ?? isActive?.(item) ?? false;
    const navigation =
      navigationProp ??
      (groups && navPlacement === "header" ? (
        <HeaderNav groups={groups} linkAs={linkAs} isActive={active} />
      ) : undefined);
    const sidebar =
      sidebarProp ??
      (groups && navPlacement === "sidebar" ? (
        <SidebarNav groups={groups} linkAs={linkAs} isActive={active} />
      ) : undefined);
    const mobileNavigation =
      mobileNavigationProp ??
      (groups ? (
        <SidebarNav
          groups={groups}
          linkAs={linkAs}
          isActive={active}
          className="p-0"
        />
      ) : undefined);
    const mobileNav = mobileNavigation ?? sidebar ?? navigation;
    return (
      <AppShellFrame
        ref={ref}
        data-slot="app-frame"
        className={className}
        header={
          <AppHeader
            brand={brand}
            right={account}
            navLabel={navLabel}
            mobileNav={mobileNav}
            mobileNavTitle={mobileNavTitle}
          >
            {navigation}
          </AppHeader>
        }
        sidebar={sidebar}
        frame={frame}
        {...props}
      >
        <AppRouteContext.Provider
          value={{
            currentPath,
            destinations:
              groups?.flatMap((group) =>
                group.items.flatMap((item) =>
                  !item.disabled && (item.to ?? item.href)
                    ? [item.to ?? item.href ?? ""]
                    : [],
                ),
              ) ?? [],
          }}
        >
          {children}
        </AppRouteContext.Provider>
      </AppShellFrame>
    );
  },
);
AppFrame.displayName = "AppFrame";

export { AppFrame };
export type { AppFrameProps, AppNavEntry, AppNavGroup, AppNavItem };
