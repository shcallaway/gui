# GUI guidelines

The one published usage guide for `@shcallaway/gui`, in the form Vercel, Primer and Atlassian use for theirs: plain rules, and Do / Don't per component. Humans and coding agents read this same file (Storybook: Introduction → Guidelines; package: `@shcallaway/gui/guidelines.md`). Components are shadcn/ui on Radix with their default look; the identity lives only in the theme tokens.

## Foundations

- **Use a gui component first.** Order of preference: a component, then its props, then compose primitives, then raw tokens only for something truly custom. Building a second `StatusBadge`, `Stat` or `PageHeader` makes a duplicate.
- **Tokens only.** Colours, radii and shadows come from `theme.css`. The theme is stock shadcn/ui (new-york, neutral, default radius and font stacks; light and dark follow the OS), copied from shadcn's theming docs, so shadcn blocks paste in unchanged. Functional (shadcn names: `background`, `foreground`, `primary`, `muted`, `accent`, `border`, `ring` and their `-foreground` pairs, plus `success`, `warning`, `info`). Use the functional names in apps (`bg-card`, `text-muted-foreground`). Never hex/rgb/oklch, Tailwind palette classes, `dark:` utilities or text under 11px.
- **Light and dark both work.** No class on the root follows the OS; `.light` / `.dark` force one.
- **One app shell, one template per job.** Every signed-in app is `AppShell` (shadcn sidebar layout) with pages inside it: list `ListPage`, record `DetailPage`, settings `SettingsPage` + `SettingsSection`, create/edit `FormPage`, dashboard or report `ReportPage`, approvals `ListPage` + `DecisionQueue`, nothing yet `EmptyState`, sign-in `AuthScreen`. Public sites and blogs use `SiteShell` + `SiteHeader` + `SiteFooter` with `SitePage` or `DocsPage` (shadcn marketing-style header and footer, no sidebar). There are no frame widths, top bars or alternative shells. The `Examples/*` stories are copyable starting points, not a standard.
- **Server-rendered pages** (MCP `/setup`, status, consent) use `@shcallaway/gui/html`: one stock doc page, no app shell; do not hand-write their HTML or CSS.

## Interface rules

- Every control works and every value is real data. Do not render a styled div that looks clickable, a hardcoded "All systems operational" or a zero-value stat card.
- Do not show internal data to people: ids, plan slugs, enum values, token counts, debug metrics.
- Copy adds information. Delete text that restates the heading, the value or the button label. Sentence case, no em dashes.
- One primary action per area. Secondary actions are `ghost` or `link` buttons.
- Do not narrate background work ("Checking access…"); use `LoadingState` or a spinner.
- Do not hide content behind "Show more", accordions or `<details>`. Render it, or use one scroll region for long uniform rows. FAQs, menus and a mobile table of contents are the exceptions.
- Tiles in a grid share one height; long names truncate.
- Vendor logos are the official mark in its own colours, checked in both themes.
- Do not fork a page into "new user" and "returning user" versions when one serves both.

## Components

### Button
- Do: one `default` button per area for the main action; `outline` or `secondary` for the next most important; `ghost` for toolbars; `link` for navigation inside prose; `destructive` only for the step that deletes.
- Do: label with a verb in sentence case ("Create key").
- Don't: put two `default` buttons side by side, add Cancel + Retry + Skip "just in case", or use a button to navigate away (use `asChild` with a link).

### Input, Textarea, Select, Field, Label
- Do: wrap each control in `Field` with a `Label`; show errors with `FieldError` under the control; use `size="sm"` only in dense rows.
- Don't: use a placeholder as the label, restate the label in helper text, or put a control on a filled surface without checking its border contrast.

### Card
- Do: use a `Card` to group one object or one set of related rows.
- Don't: nest a `Card` inside a `Card`, or give a non-interactive card a hover state.

### Badge, StatusDot, Alert, Toast
- Do: use `tone` (neutral, info, success, warning, danger) so the same status looks the same everywhere; keep a badge to one or two words.
- Don't: use colour alone to carry meaning, show an enum value as its label, or use `Alert` for something that is not a message about the page.

### Dialog, Sheet, ConfirmDialog
- Do: a title that names the action; one primary button; `ConfirmDialog` for destructive steps, with the consequence in the body.
- Don't: open a dialog for something a section can show inline, or stack dialogs.

### DropdownMenu
- Do: put the less-used actions of a row or header here; mark destructive items with `variant="destructive"` and place them last.
- Don't: hide the single primary action in a menu.

### Tabs, ToggleGroup
- Do: `Tabs` switch between views of the same object; `ToggleGroup` switches a setting or filter.
- Don't: use tabs for steps in a flow, or for navigation to other routes.

### Tooltip
- Do: name an icon-only button; add a shortcut with `shortcut`.
- Don't: put essential information, or anything touch users need, in a tooltip.

### Table, DataList, ListRow, Pagination
- Do: separate rows with spacing and a hover tint; right-align numbers; page long lists.
- Don't: add a divider between every row, or truncate a list behind "Show all".

### PageHeader, SectionHeader, SettingsSection, ActionBar
- Do: one `PageHeader` per page with its actions in the action slot; one action per section, beside the heading.
- Don't: repeat the heading as a kicker or subtitle, or add a feature as another header button.

### EmptyState, LoadingState
- Do: title, one line and the section's button; use the shared loading state.
- Don't: write two different empty states on one page.

## Migrating an app to AppShell

shadcn's own pattern is one sidebar block (sidebar-07) with pages inside it; gui now ships exactly that. Apps change to fit it; gui adds no options for an app that differs. Keep behavior, data, routes, auth and wording.

1. Replace the app's frame with one `AppShell` around the routes (React Router: the layout route's element):
   `<AppShell brand={{ name, icon, to: "/" }} nav={groups} user={{ name, email, onSignOut }} breadcrumb={trail} linkAs={Link}>` then `<Outlet />`.
   `nav` is groups of `{ label?, items: [{ to | href, label, icon, badge, active }] }`; set `active` yourself from the router (a child route keeps its section's item active). `breadcrumb` is `[{ label, to }, ..., { label }]` ending at the current page; compute it from the route in one place.
2. Delete the old frame: `AppFrame`, `AppHeader`, `AppHeaderBrand`, `AppHeaderLink`, `AppAccountMenu`, `AppNav`, `AppSidebar*`, `AppFooter`, per-app `Shell` and top-bar code. Remove `frame`, `navPlacement`, `navigation`, `mobileNavigation`, `sidebar`, `currentPath`. The account menu is `user`; extra items go in `user.menu`.
3. Swap templates:

| Old | New |
|---|---|
| `EntityListPage` | `ListPage` (same props: `filters`, `status`, `emptyState`, `pagination`) |
| `AppPage` (settings) | `SettingsPage` |
| `AppPage` (form) | `FormPage` |
| `AppPage` (anything else) | `Page` |
| `DetailPage`, `ReportPage` | same names; drop `breadcrumbs` |
| `MarketingPage` | `SitePage` inside `SiteShell`; hero is plain heading and text, no eyebrow |
| `Page archetype="auth"` and `AuthScreen` | `AuthScreen` |
| `Page archetype="centered"` or `"container"`, `PageStack`, `rhythm`, `width`, `layout`, `size` | delete; the template sets width and rhythm |
| `breadcrumbs` prop on any page | `AppShell breadcrumb` |

4. Public sites and blogs (no sign-in) do not use `AppShell`: `SiteShell` with `SiteHeader brand actions` (links as children) and `SiteFooter`, then `SitePage` or `DocsPage` per route.
5. Verify: typecheck, lint, build, `bunx gui-check --ratchet`, then 390 and 1440 in light and dark: the sidebar opens as a sheet on a phone, the trigger collapses it on desktop, every nav item and the account menu work.
