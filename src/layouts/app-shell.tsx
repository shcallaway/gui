import { ChevronsUpDown, LogOut } from "lucide-react";
import type * as React from "react";

import { isPresent } from "../lib/present";
import { cn } from "../lib/utils";
import { Avatar } from "../primitives/avatar";
import {
  BreadcrumbCurrent,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
  Breadcrumbs,
} from "../primitives/breadcrumbs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../primitives/dropdown-menu";
import { Separator } from "../primitives/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "../primitives/sidebar";
import { TextLink } from "../primitives/typography";

/** One destination in the sidebar. */
interface AppNavItem {
  /** Stable key; defaults to `to`, then `href`, then the position. */
  key?: string;
  label: React.ReactNode;
  /** Router destination, handed to `linkAs` as `to`. */
  to?: string;
  /** Plain destination, handed to `linkAs` (or `<a>`) as `href`. */
  href?: string;
  icon?: React.ReactNode;
  /** A count shown at the end of the row. */
  badge?: React.ReactNode;
  /** Passed to `linkAs` as `end` (React Router's NavLink exact match). */
  end?: boolean;
  /** Marks this item as the current page. */
  active?: boolean;
  disabled?: boolean;
}

/** A labelled run of items. */
interface AppNavGroup {
  label?: React.ReactNode;
  items: AppNavItem[];
}

interface AppShellBrand {
  name: React.ReactNode;
  /** A 16px icon shown in the brand tile. */
  icon?: React.ReactNode;
  to?: string;
  href?: string;
}

interface AppShellUser {
  name?: string;
  email?: string;
  /** Adds a "Sign out" item to the account menu. */
  onSignOut?: () => void;
  /** Extra DropdownMenuItems above Sign out. */
  menu?: React.ReactNode;
}

interface AppShellCrumb {
  label: React.ReactNode;
  /** Omit on the last (current) crumb. */
  to?: string;
  href?: string;
}

interface AppShellProps {
  brand: AppShellBrand;
  nav: AppNavGroup[];
  user?: AppShellUser;
  /** The trail in the header, ending at the current page. */
  breadcrumb?: AppShellCrumb[];
  /** Component that renders every link, e.g. React Router's `Link`. Defaults to `<a>`. */
  linkAs?: React.ElementType;
  defaultOpen?: boolean;
  className?: string;
  children?: React.ReactNode;
}

function renderLink(
  target: { to?: string; href?: string; end?: boolean },
  LinkAs: React.ElementType | undefined,
  children: React.ReactNode,
  className?: string,
) {
  if (!LinkAs)
    return (
      <a href={target.href ?? target.to} className={className}>
        {children}
      </a>
    );
  return (
    <LinkAs
      to={target.to}
      href={target.href}
      end={target.end}
      className={className}
    >
      {children}
    </LinkAs>
  );
}

function ShellBrand({
  brand,
  linkAs,
}: {
  brand: AppShellBrand;
  linkAs: React.ElementType | undefined;
}) {
  return (
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" asChild>
            {renderLink(
              brand,
              linkAs,
              <>
                {brand.icon ? (
                  <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground [&_svg]:size-4">
                    {brand.icon}
                  </div>
                ) : null}
                <span className="truncate font-semibold">{brand.name}</span>
              </>,
            )}
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
  );
}

function ShellSidebar({
  brand,
  nav,
  user,
  linkAs,
}: {
  brand: AppShellBrand;
  nav: AppNavGroup[];
  user: AppShellUser | undefined;
  linkAs: React.ElementType | undefined;
}) {
  const { isMobile, setOpenMobile } = useSidebar();
  return (
    <Sidebar>
      <ShellBrand brand={brand} linkAs={linkAs} />
      <SidebarContent>
        {nav.map((group, groupIndex) => (
          <SidebarGroup
            // oxlint-disable-next-line react/no-array-index-key -- nav groups have no id; the list is static per render
            key={groupIndex}
          >
            {group.label ? (
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            ) : null}
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item, index) => (
                  <SidebarMenuItem
                    key={item.key ?? item.to ?? item.href ?? index}
                  >
                    <SidebarMenuButton
                      asChild
                      isActive={item.active ?? false}
                      aria-disabled={item.disabled ? true : undefined}
                      onClick={() => setOpenMobile(false)}
                    >
                      {renderLink(
                        item,
                        linkAs,
                        <>
                          {item.icon}
                          <span>{item.label}</span>
                        </>,
                      )}
                    </SidebarMenuButton>
                    {isPresent(item.badge) ? (
                      <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                    ) : null}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      {user ? (
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton
                    size="lg"
                    className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                  >
                    <Avatar
                      name={user.name ?? user.email ?? "Account"}
                      size={32}
                    />
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-medium">
                        {user.name ?? user.email}
                      </span>
                      {user.name && user.email ? (
                        <span className="truncate text-xs text-muted-foreground">
                          {user.email}
                        </span>
                      ) : null}
                    </div>
                    <ChevronsUpDown className="ml-auto size-4" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="min-w-56 max-w-72"
                  side={isMobile ? "bottom" : "right"}
                  align="end"
                  sideOffset={4}
                >
                  {user.email ? (
                    <DropdownMenuLabel className="truncate font-normal text-muted-foreground">
                      {user.email}
                    </DropdownMenuLabel>
                  ) : null}
                  {user.menu}
                  {user.onSignOut ? (
                    <>
                      {user.email || user.menu ? (
                        <DropdownMenuSeparator />
                      ) : null}
                      <DropdownMenuItem onSelect={() => user.onSignOut?.()}>
                        <LogOut />
                        Sign out
                      </DropdownMenuItem>
                    </>
                  ) : null}
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      ) : null}
    </Sidebar>
  );
}

function CrumbLink({
  crumb,
  target,
  linkAs: LinkAs,
}: {
  crumb: AppShellCrumb;
  target: string;
  linkAs?: React.ElementType | undefined;
}) {
  if (LinkAs) {
    return (
      <TextLink asChild muted className="font-normal">
        <LinkAs to={crumb.to} href={crumb.href}>
          {crumb.label}
        </LinkAs>
      </TextLink>
    );
  }
  return (
    <TextLink muted href={target} className="font-normal">
      {crumb.label}
    </TextLink>
  );
}

function ShellBreadcrumb({
  items,
  linkAs: LinkAs,
}: {
  items: AppShellCrumb[];
  linkAs: React.ElementType | undefined;
}) {
  return (
    <Breadcrumbs>
      <BreadcrumbList>
        {items.map((crumb, index) => {
          const last = index === items.length - 1;
          const target = crumb.to ?? crumb.href;
          return (
            <BreadcrumbItem
              // oxlint-disable-next-line react/no-array-index-key -- crumb labels can repeat and crumbs have no id
              key={index}
              className={last ? "" : "shrink-0"}
            >
              {last || !target ? (
                <BreadcrumbCurrent>{crumb.label}</BreadcrumbCurrent>
              ) : (
                <CrumbLink crumb={crumb} target={target} linkAs={LinkAs} />
              )}
              {last ? null : <BreadcrumbSeparator />}
            </BreadcrumbItem>
          );
        })}
      </BreadcrumbList>
    </Breadcrumbs>
  );
}

/**
 * The one application shell: shadcn's sidebar layout (sidebar-07 shape).
 * A collapsible sidebar holds the brand, the navigation and the account menu
 * (a sheet on a phone); the header holds the sidebar trigger and the
 * breadcrumb; pages render below it. Sign-in and public pages do not use it.
 */
function AppShell({
  brand,
  nav,
  user,
  breadcrumb,
  linkAs,
  defaultOpen,
  className,
  children,
}: AppShellProps) {
  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <ShellSidebar brand={brand} nav={nav} user={user} linkAs={linkAs} />
      <SidebarInset className={cn("min-w-0", className)}>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          {breadcrumb?.length ? (
            <ShellBreadcrumb items={breadcrumb} linkAs={linkAs} />
          ) : null}
        </header>
        <div className="flex min-w-0 flex-1 flex-col p-4 md:p-6">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

export { AppShell };
export type {
  AppNavGroup,
  AppNavItem,
  AppShellBrand,
  AppShellCrumb,
  AppShellProps,
  AppShellUser,
};
