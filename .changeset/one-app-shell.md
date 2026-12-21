---
"@shcallaway/gui": major
---

One app shell. `AppShell` is shadcn's sidebar layout (collapsible sidebar with brand, grouped nav and the account menu in the footer, a sheet on a phone, header with the sidebar trigger and breadcrumb), built on a stock `Sidebar` primitive. `AppFrame`, `AppHeader`, `AppHeaderBrand`, `AppHeaderLink`, `AppAccountMenu`, `AppNav`, `AppSidebar*`, `AppFooter`, the `frame` prop (`tool`/`data`) and every page width option are removed.

Page templates are now one per job on one fixed-width `Page`: `ListPage` (was `EntityListPage`), `DetailPage`, `SettingsPage`, `FormPage`, `ReportPage`, `AuthScreen`, plus `EmptyState`. `AppPage`, `MarketingPage`, `PageStack`, `PageTop` and the `Page` `archetype`/`rhythm`/`width` props are removed; breadcrumbs move from pages to `AppShell breadcrumb`. Content sites get `SiteShell`, `SiteHeader`, `SiteFooter` and `SitePage`; `DocsPage` is a content-site page. New `Skeleton` primitive. See "Migrating an app to AppShell" in docs/guidelines.md.
