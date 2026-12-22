import { ChevronsUpDown, LogOut } from "lucide-react";
import type * as React from "react";

import { hasText } from "../lib/has-text";
import { positional } from "../lib/positional";
import { hasNode } from "../lib/present";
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
  /**
   * How many things behind this item need the person's attention (pending
   * approvals, failing servers). The only thing the sidebar count means; a
   * total of everything is not a count to show here.
   */
  attention?: number;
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

/** The signed-in account. The email is required, so the avatar is never blank (initials of the name, else of the email, when there is no photo). */
interface AppShellUser {
  /** Optional: with no name the email shows once, on one line. */
  name?: string;
  email: string;
  /** Photo; the avatar falls back to the initials of `name`. */
  avatarUrl?: string;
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
  user: AppShellUser;
  /** The trail in the header, ending at the current page. */
  breadcrumb?: AppShellCrumb[];
  /** Component that renders every link, e.g. React Router's `Link`. Defaults to `<a>`. */
  linkAs?: React.ElementType;
  defaultOpen?: boolean;
  children?: React.ReactNode;
}

function renderLink(
  target: { to?: string; href?: string; end?: boolean },
  LinkAs: React.ElementType | undefined,
  children: React.ReactNode,
  className?: string,
) {
  if (LinkAs === undefined)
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
                {hasNode(brand.icon) ? (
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
  user: AppShellUser;
  linkAs: React.ElementType | undefined;
}) {
  const { isMobile, setOpenMobile } = useSidebar();
  return (
    <Sidebar>
      <ShellBrand brand={brand} linkAs={linkAs} />
      <SidebarContent>
        {positional(nav, (group) => (
          <SidebarGroup>
            {hasNode(group.label) ? (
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
                      aria-disabled={item.disabled === true ? true : undefined}
                      {...(item.attention !== undefined && item.attention > 0
                        ? { title: `${item.attention} need attention` }
                        : {})}
                      onClick={() => {
                        setOpenMobile(false);
                      }}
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
                    {item.attention !== undefined && item.attention > 0 ? (
                      <SidebarMenuBadge
                        tone="warning"
                        aria-label={`${item.attention} need attention`}
                      >
                        {item.attention}
                      </SidebarMenuBadge>
                    ) : null}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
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
                    name={hasText(user.name) ? user.name : user.email}
                    {...(hasText(user.avatarUrl)
                      ? { src: user.avatarUrl, alt: "" }
                      : {})}
                    size={32}
                  />
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    {hasText(user.name) ? (
                      <>
                        <span className="truncate font-medium">
                          {user.name}
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                          {user.email}
                        </span>
                      </>
                    ) : (
                      <span className="truncate font-medium">{user.email}</span>
                    )}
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
                <DropdownMenuLabel className="truncate font-normal text-muted-foreground">
                  {user.email}
                </DropdownMenuLabel>
                {user.menu}
                {user.onSignOut ? (
                  <>
                    <DropdownMenuSeparator />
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
  if (LinkAs !== undefined) {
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
        {positional(items, (crumb, index) => {
          const last = index === items.length - 1;
          const target = crumb.to ?? crumb.href;
          return (
            <BreadcrumbItem className={last ? "" : "shrink-0"}>
              {last || !hasText(target) ? (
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
  children,
}: AppShellProps) {
  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <ShellSidebar brand={brand} nav={nav} user={user} linkAs={linkAs} />
      <SidebarInset className="min-w-0">
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          {breadcrumb !== undefined && breadcrumb.length > 0 ? (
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
