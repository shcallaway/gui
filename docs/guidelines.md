# GUI guidelines

The one published usage guide for `@shcallaway/gui`, in the form Vercel, Primer and Atlassian use for theirs: plain rules, and Do / Don't per component. Humans and coding agents read this same file (Storybook: Introduction → Guidelines; package: `@shcallaway/gui/guidelines.md`). Components are shadcn/ui on Radix with their default look; the identity lives only in the theme tokens.

## Foundations

- **Use a gui component first.** Order of preference: a component, then its props, then compose primitives, then raw tokens only for something truly custom. Building a second `StatusBadge`, `Stat` or list makes a duplicate.
- **Tokens only.** Colours, radii and shadows come from `theme.css`. The theme is stock shadcn/ui (new-york, neutral, default radius and font stacks; light and dark follow the OS), copied from shadcn's theming docs, so shadcn blocks paste in unchanged. Functional (shadcn names: `background`, `foreground`, `primary`, `muted`, `accent`, `border`, `ring` and their `-foreground` pairs, plus `success`, `warning`, `info`). Use the functional names in apps (`bg-card`, `text-muted-foreground`). Never hex/rgb/oklch, Tailwind palette classes, `dark:` utilities or text under 11px.
- **Light and dark both work.** No class on the root follows the OS; `.light` / `.dark` force one.
- **One app shell, one template per job.** Every signed-in app is `AppShell` (shadcn sidebar layout) with pages inside it: list `ListPage`, record `DetailPage`, settings `SettingsPage` + `SettingsSection`, create/edit `FormPage`, dashboard or report `ReportPage`, approvals `ListPage` + `DecisionQueue`, nothing yet `EmptyState`, sign-in `AuthScreen`. Public sites and blogs use `SiteShell` + `SiteHeader` + `SiteFooter` with `SitePage` or `DocsPage` (shadcn marketing-style header and footer, no sidebar). There are no frame widths, top bars or alternative shells. The `Examples/*` stories are copyable starting points, not a standard.
- **A change may not add a variant or prop unless it removes one.** `api/gui.api.md` is the checked-in list of every export and prop (the API Extractor report Primer and Fluent keep); `bun run api:report` rewrites it and CI fails if it is stale, so any addition shows in the PR diff and needs a removal beside it.
- **Consistency comes from a smaller gui, not from checks.** Apps pass data and gui decides the look: one list (`ResourceList`), one status set (`StatusBadge`), two button styles, fixed page templates with named slots. Where a choice would let two apps differ, gui has no prop for it. Polaris restricts a composed part to its documented props and Base UI keeps styling to the part's own state; gui does the same. gui parts take no `className` or `style`: the props are gone from the types and ignored at runtime (Polaris components take neither; Atlassian moved to restricted styling). `gui-check` rule E18 fails any `className` or `style` on a gui component in an app. When a design needs something gui does not offer, change the app's page to fit gui.
- **Apps ship no CSS of their own.** The only stylesheet an app has is a file that imports gui's (`@import "@shcallaway/gui/theme.css"`, plus Tailwind); no other `.css` file, `<style>` tag, `@apply` or CSS-in-JS. `gui-check` rule E19 fails it, and `--ratchet` allows no exceptions, so `.gui-check-baseline.json` stays all zeros.
- **Apps write no `className` or `style`.** Plain HTML in an app is unstyled; the shared lint config `oxlint-gui-app.json` (`react/forbid-dom-props`, `react/forbid-component-props`) fails the build on either prop.
- **Server-rendered pages** (MCP `/setup`, status, consent) use `@shcallaway/gui/html`: one stock doc page, no app shell; do not hand-write their HTML or CSS.

## Interface rules

- Every control works and every value is real data. Do not render a styled div that looks clickable, a hardcoded "All systems operational" or a zero-value stat card.
- Do not show internal data to people: ids, plan slugs, enum values, token counts, debug metrics.
- Copy adds information. Delete text that restates the heading, the value or the button label. Sentence case, no em dashes.
- One primary action per page, in the page template's `action` slot (Primer). Everything else is an `outline` button or, for a row, an item of the list.
- Do not narrate background work ("Checking access…"); use `LoadingState` or a spinner.
- Do not hide content behind "Show more", accordions or `<details>`. Render it, or use one scroll region for long uniform rows. FAQs, menus and a mobile table of contents are the exceptions.
- Tiles in a grid share one height; long names truncate.
- Vendor logos are the official mark in its own colours, checked in both themes.
- Do not fork a page into "new user" and "returning user" versions when one serves both.

## Components

### Button

- Do: `default` for the page's one primary action; `outline` for any other button. Label with a verb in sentence case ("Create key").
- Do: put a row's destructive action in that row's overflow menu with `confirm`; the red destructive style exists only inside `ConfirmDialog` (Primer: destructive actions confirm).
- Don't: pass `size`, `className` or another `variant` (there are none), put two `default` buttons side by side, or use a button to navigate away (use `asChild` with a link).

### Input, Textarea, Select, Field, Label

- Do: wrap each control in `Field` with a `Label`. At `md` and up the label sits in a fixed column beside the control and never wraps; on a phone it stacks. Show errors with `FieldError` under the control.
- Don't: use a placeholder as the label, restate the label in helper text, or put a control on a filled surface without checking its border contrast.

### Card

- Do: use a `Card` to group one object or one set of related rows.
- Don't: nest a `Card` inside a `Card`, or give a non-interactive card a hover state.

### StatusBadge, StatusDot, StatusLine, Badge, Alert, Toast

- Do: show a resource's status with `StatusBadge status="ok|attention|failing|off|pending"`. Each key has one colour and one fixed label set by gui ("Needs attention", "Failing", "Off", "Pending"); apps pass the key and never a word. `ok` renders no badge (Polaris: don't badge the default state), so a healthy or finished item shows nothing. Show the status once, in the badge: never again as "Done ·" in the meta line or an "Outcome" fact. `StatusDot` and `StatusLine` take the same keys.
- Do: use `Badge` only for a short neutral label (a count, a kind, a version); it has no status colours. `Alert` and `Toast` keep `tone` for messages.
- Don't: put a second free-form `Badge` next to a `StatusBadge` ("No approval needed" is meta text), invent a status word ("connected" vs "healthy"), pass colours or labels, use colour alone to carry meaning, or use `Alert` for something that is not a message about the page.

### Dialog, DetailSheet, ConfirmDialog

- Do: a title that names the action; one footer, `FormActions` with Cancel and the primary (never Save alone, never a shaded band); `ConfirmDialog` for destructive steps, with the consequence in the body.
- Do: a create or edit form with more than about six fields goes in a `DetailSheet` (title, `FormActions` footer) or on its own page, not in a centered `Dialog` (Polaris and Atlassian modal guidance: modals are for short tasks). Post-save advice ("click Connect after saving") is a field `hint`, the same small muted help text as every other hint.
- Do: a `DetailSheet` shows one thing beside a list: its name (not its description) and `status` in a fixed header with the close button, then a padded body of `Facts`, `Alert` and lists. Errors go in an `Alert` (icon, `AlertTitle`, text; every tone has the same shape and only the icon colour differs), never a plain box; the one fix for the thing (Connect, Reconnect, Test again) is the sheet's `footer`, so you can act without closing it. A list inside the sheet is flat (no card around it).
- Don't: open a dialog for something a section can show inline, stack dialogs, or build a side panel from the `Sheet` primitive.

### DropdownMenu

- Do: put the less-used actions of a row or header here; mark destructive items with `variant="destructive"` and place them last.
- Don't: hide the single primary action in a menu.

### ChoiceGroup, Tabs, ToggleGroup

- Do: choose one value in a form (a mode, a scope, a network) with `ChoiceGroup`: compact stacked radio rows with a one-line description each (shadcn RadioGroup, Primer RadioGroup), not a card per option, so a form stays short. A value that can't change after creation is not a disabled ChoiceGroup: show it as a read-only `Input` with a hint (Primer: read-only fields). `Tabs` switch between views of the same object; `ToggleGroup` filters a list view.
- Don't: use tabs or a ToggleGroup to set a form value, for steps in a flow, or for navigation to other routes.

### FormActions, Field

- Do: end every form, page, sheet or dialog with one `FormActions`: Cancel then the primary, primary last (Primer); stacked full width with the primary on top on a phone. `FormActions` is as wide as a field (one form width), so the buttons sit under the inputs (Polaris FormLayout).
- Do: destructive or rare actions ("Remove policy", "Turn off") go in the page's `menu` (Primer PageHeader: the "…" after the primary action), and always confirm.
- Do: a `Field` stacks its label above the control everywhere (shadcn's default), so inputs get the full width. Say "(optional)" in the label of an optional field and never mark required ones (Polaris, Primer). A checkbox or switch has its label beside it, never truncated.
- Don't: place Save next to a destructive button, put a lone "…" inside a form, left-align a lone primary, lay buttons out yourself, or write "(optional)" and an asterisk on the same form.

### Tooltip

- Do: name an icon-only button; add a shortcut with `shortcut`.
- Don't: put essential information, or anything touch users need, in a tooltip.

### ResourceList, Table, Pagination

- Do: every page of things is a `ResourceList` (Polaris ResourceList) through `ListPage`: data in (title, description, status, timestamp, one primary action, overflow menu items), layout out. Page long lists with `Pagination`.
- Do: use `Table` only inside a `ReportPage` for ranked or numeric data; right-align numbers.
- Do: a row is either a link (`href`/`to`/`onOpen`) or static, and no row has a chevron (Polaris ResourceItem, Primer); gui decides from the data, so give every row of one list the same kind. Every row of one list has the same trailing layout: its one action (an outline button) if it has one, then the "…" menu; at most one inline control plus the menu. A row is the title with its `status` beside it, one `description` (clamped at two lines), and one meta line (`meta` facts and `timestamps`, joined by "·"), at most three items (scope · last used · expires); the rest goes in the edit or detail view and a long value such as a URL is the `description`. A server's long text or error goes on its `DetailSheet`, not in the row. A whole-row link goes to a page, or for a sheet or dialog on the same page `onOpen` (Polaris, Atlassian); dates go in `timestamps` as Date or ISO values, and `<Timestamp value>` renders one elsewhere. gui formats every date the same way.
- Do: a row with an on/off setting uses `toggle` (a labelled `Switch`, trailing, the same on every row); never mix a button on some rows and a "…" menu on others for the same setting (Primer ToggleSwitch). The switch label is for screen readers; say once in the page description what the switches do, instead of repeating it on every row. One request-like thing is one row shape wherever it appears.
- Don't: build a list from `Table` rows, cards or hand-made rows, format timestamps yourself, pass "Added Nov 7" strings, add a "Details" button, or put a second button in a row (extra actions go in the overflow menu).

### CodeBlock

- Do: show code, JSON and commands in `CodeBlock`: long lines always wrap (GitHub, Primer), so a block never scrolls sideways inside a dialog or sheet. Only logs take `scroll` (vertical).
- Don't: pass a `wrap` prop (it is gone) or put a form in a `Card`: forms sit directly on the page with one `FormActions`.

### Facts, MetaLine

- Do: `Facts` is the one description list (a detail page's properties column, a settings section, a sheet): label small and muted over the value, one column everywhere; any date value is a `<Timestamp>`; an id, hash or client string is a `code` fact, so raw strings never sit in prose.
- Do: `MetaLine` joins secondary pieces with "·" (list rows, batch items, page meta). Metadata never separates by a gap in one place and a dot in another.
- Don't: build a grid of key-values of your own, or mix an id into a sentence ("via auto:apw_…").

### Page widths and slots

- Do: every page template has the same width (Polaris offers a default and a full width; gui only the default), so a list, a detail page, a settings page and a form page share left and right edges. Fields and `FormActions` fill that width too, so the header's actions, the inputs and the buttons line up; the column starts at the sidebar's gutter, it is not centred. The description is optional; the spacing is identical without one.
- Do: a detail page (`DetailPage`) is the one record layout: title, `state` (a StatusBadge), the body as flat sections, and a `Facts` properties column. The page's rare actions are its `menu`.
- Don't: put a `Card` in a `Card` (an item with its arguments is a flat section: heading, `MetaLine`, `CodeBlock`), or pass a width.

### Status

- Do: every state is a `StatusBadge` or `StatusLine` (status plus its `actions` as links, e.g. "Everything on · 5:57 left · Turn off" or "Notifications are on · Send test · Turn off"), in the page `meta` slot or at the top of a settings section; the same line shows on every tab of a page; an error that blocks is `Alert tone="danger"`.
- Don't: write "Healthy" or "Connected" as plain text, put the actions in a row of buttons under the line, or show the line on one tab only.
- Do: the sidebar count (`attention` on a nav item) is the number of things that need the person's attention and nothing else. It uses the warning tone like the "Needs attention" badge and the link says "N need attention" (tooltip and aria label), as Polaris nav badges do (a badge in the nav item's own status tone). Never a total.
- Do: the account in the sidebar footer shows the name over the email; with no name it shows the email once on one line, and the avatar initials come from letters only.

### SectionHeader

- Do: a "See all" link is the `link` prop.
- Don't: put a link in `actions` or in the title.

### AuthScreen

- Do: its buttons are full width; pass them as children.

### Page templates, SectionHeader, SettingsSection, ActionBar

- Do: pass `title`, `description` and one `action` to the template; its header places them. One action per section, beside the heading.
- Don't: repeat the heading as a kicker or subtitle, add a feature as another header button, or wrap the template's body in your own layout (templates take data and named slots, no `className` or `style`).

### EmptyState, LoadingState

- Do: title, one line and the section's button; use the shared loading state.
- Don't: write two different empty states on one page.

## Migrating an app to AppShell

shadcn's own pattern is one sidebar block (sidebar-07) with pages inside it; gui now ships exactly that. Apps change to fit it; gui adds no options for an app that differs. Keep behavior, data, routes, auth and wording.

1. Replace the app's frame with one `AppShell` around the routes (React Router: the layout route's element):
   `<AppShell brand={{ name, icon, to: "/" }} nav={groups} user={{ name, email, avatarUrl?, onSignOut }} breadcrumb={trail} linkAs={Link}>` then `<Outlet />`.
   `nav` is groups of `{ label?, items: [{ to | href, label, icon, badge, active }] }`; set `active` yourself from the router (a child route keeps its section's item active). `breadcrumb` is `[{ label, to }, ..., { label }]` ending at the current page; compute it from the route in one place.
2. Delete the old frame: `AppFrame`, `AppHeader`, `AppHeaderBrand`, `AppHeaderLink`, `AppAccountMenu`, `AppNav`, `AppSidebar*`, `AppFooter`, per-app `Shell` and top-bar code. Remove `frame`, `navPlacement`, `navigation`, `mobileNavigation`, `sidebar`, `currentPath`. The account is `user` and is required: `name` and `email` always show, and the avatar falls back to the initials of `name`, so it is never blank; extra items go in `user.menu`.
3. Swap templates:

| Old                                                                                            | New                                                                                             |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `EntityListPage`                                                                               | `ListPage` (`items`, `search`, `filters`, `tabs`, `status`, `empty`, `pagination`; no children) |
| `AppPage` (settings)                                                                           | `SettingsPage`                                                                                  |
| `AppPage` (form)                                                                               | `FormPage`                                                                                      |
| `AppPage` (anything else)                                                                      | `Page`                                                                                          |
| `DetailPage`, `ReportPage`                                                                     | same names; drop `breadcrumbs`                                                                  |
| `MarketingPage`                                                                                | `SitePage` inside `SiteShell`; hero is plain heading and text, no eyebrow                       |
| `Page archetype="auth"` and `AuthScreen`                                                       | `AuthScreen`                                                                                    |
| `Page archetype="centered"` or `"container"`, `PageStack`, `rhythm`, `width`, `layout`, `size` | delete; the template sets width and rhythm                                                      |
| `breadcrumbs` prop on any page                                                                 | `AppShell breadcrumb`                                                                           |

4. Public sites and blogs (no sign-in) do not use `AppShell`: `SiteShell` with `SiteHeader brand actions` (links as children) and `SiteFooter`, then `SitePage` or `DocsPage` per route.
5. Verify: typecheck, lint, build, `bunx gui-check --ratchet`, then 390 and 1440 in light and dark: the sidebar opens as a sheet on a phone, the trigger collapses it on desktop, every nav item and the account menu work.

## Migrating to 4.0.0-next.9 (fewer choices)

| Was                                                                                          | Now                                                                                      |
| -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `actions={…}` on a page template                                                             | `action={…}`: one primary `Button`                                                       |
| `ListPage` with `filters={<FilterBar/>}` and a `Table`, `DataList` or `ListRow*` as children | `ListPage items={…} search={…} filters={[…]} tabs={…}`; rows are `ResourceListItem` data |
| `Badge tone`, `dot`, `size`, status variants                                                 | `StatusBadge status` (or a plain `Badge`)                                                |
| `StatusDot tone`, `StatusLine tone` and `action` node                                        | `status` key; `actions: [{ label, onClick }]` or `[{ label, href }]`                     |
| `Button size`, `variant` ghost, secondary, link or destructive, `buttonVariants`             | `default` or `outline`; icon and text-link needs are met by the templates                |
| row Remove/Delete buttons                                                                    | `menu: [{ label, onSelect, confirm }]`                                                   |
| `PageHeader`, `FilterBar`, `DataList`, `ListRow*`, `badgeVariants`, `statusDotVariants`      | not exported                                                                             |
| `AppShell user` optional, `name`/`email` optional                                            | required                                                                                 |
| `className` or `style` on gui parts                                                          | removed from every gui part (types and runtime)                                          |

## Migrating to 4.0.0-next.10

| Was                                                   | Now                                                    |
| ----------------------------------------------------- | ------------------------------------------------------ |
| `timestamp` on a ResourceList item                    | `timestamps: [{ label?, at }]` with Date or ISO values |
| "Details" button in a row                             | `href`/`to` on the item (whole-row link)               |
| Save, Cancel and destructive buttons laid out by hand | `FormActions` (`menu` for destructive items)           |
| `Tabs` or `ToggleGroup` setting a form value          | `ChoiceGroup`                                          |
| two-column grid of key-values                         | `Facts`, dates as `Timestamp`                          |
| "See all" in `actions`                                | `SectionHeader link`                                   |
