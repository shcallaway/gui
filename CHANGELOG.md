# @shcallaway/gui

## 4.0.0-next.23

`gui-check` only. Exports and props: 0 removed, 0 added.

- Rule A1 also fails on `RULES.md`, so agent rules cannot be renamed into it.

## 4.0.0-next.22

List rows, internals only. Exports and props: 0 removed, 0 added.

- `ResourceList` rows no longer draw a chevron: a row that opens something is a whole-row link, as in Polaris ResourceItem and Primer. Trailing controls are one action (or the switch) plus the "…" menu.
- Row descriptions clamp at two lines instead of cutting off mid-word on one.

## 4.0.0-next.21

Base theme refresh, values only. Exports and props: 0 removed, 0 added; no new tokens.

- One accent: the blue of the app icons is the primary colour (buttons, links, focus ring, checked controls, selected nav item) in both themes; white text on it is 5.2:1.
- Surfaces: the dark canvas is a dark grey (not near-black) with cards one step lighter; the light canvas is off-white with white cards; borders are a touch more visible.
- Type: page titles are larger and bold (30px on wider screens), section headings 18px, body unchanged.
- Width: pages are centred and up to 72rem wide (was 56rem, left-aligned); the `data` frame is 90rem and the `tool` frame 64rem.

## 4.0.0-next.20

Base style for a raw `<canvas>` (fits the column, touches draw instead of scrolling), so an app with an editor canvas ships no CSS. Exports and props: 0 removed, 0 added.

## 4.0.0-next.19

Apps ship no CSS of their own. Exports: 0 removed, 0 added. Props: none added.

- `gui-check` rule E19 fails an app stylesheet with its own rules, a `<style>` tag or a CSS-in-JS import. `--ratchet` now fails on any count above zero and on any baseline entry above zero.
- Fixes so apps can drop their own copies: the `/html` renderers hide `[hidden]` elements, and `Prose` switches Shiki's dual-theme code colours with the theme.

## 4.0.0-next.18

Parts can't be restyled (Polaris model). Exports: 0 removed, 0 added. Props removed: `className` and `style` from every exported part (types; shadcn-derived parts included), plus `AuthScreen cardClassName`, `Dialog className`, `Table containerClassName`. Added: none. `Table stickyHeader` now scrolls inside a fixed 70svh region.

- gui keeps its own internal styling; a part takes no className or style, so an app cannot restyle it.

## 4.0.0-next.17

Round 6 (phone fixes). Exports and props: 0 removed, 0 added; four per-part spacing and surface choices removed.

- `PageHeader` actions (the primary action and the page "…" menu) always sit on the title row, right-aligned, on a phone too; there is no stacked placement.
- `Field` has one checkbox layout (box aligned to the first line of the label, hint under it). Apps stop pairing a bare `Checkbox` with a `Label`.
- `Dialog` lays out its header, body and footer with one gap; `DialogHeader` and `DialogFooter` carry no margins, so a body can no longer touch the footer.
- `Sheet` and `Dialog` share one surface, `bg-background` (shadcn).

## 4.0.0-next.16

Backslide audit and revert (next.9 to next.16). Removed this round: `StatusValue` and the per-app status label, `DialogContent`/`Dialog` `size`, `dialogContentVariants`, `SidebarMenuBadge` `tone`, `Field` `optional`, `ResourceListItem` `badge`, `Page` `menuLabel`. Added: none.

- `StatusBadge` has five fixed labels set by gui; no label prop or map. `ok` renders no badge anywhere (Polaris: don't badge the default state).
- One dialog width. The nav attention badge has one look.
- `api/gui.api.md` is the checked-in public API report (`bun run api:report`); CI fails when it is stale, so any added export or prop shows in the PR diff. Guideline: a change may not add a variant or prop unless it removes one.

## 4.0.0-next.15

Round 6 (Approvals usability): fewer widths, shorter rows. Exports and props: 1 token removed (`--gui-measure-form`), 0 added.

- One content width: `Field` and `FormActions` fill the page column (the form measure token is removed), so header actions, inputs and buttons line up. `Page` is no longer centred; it starts at the sidebar's gutter.
- `ResourceList` rows are shorter (one row height for every list) and vertically centre their trailing controls. The `toggle` label is read by screen readers only; name the switch once in the page description.
- `DisclosureTrigger` uses a chevron icon, not a text triangle.
- Timestamps in the last week read relative ("4 hours ago"), older ones dated; the dated form is the tooltip.

## 4.0.0-next.14

Round 5 (gateway desktop leftovers): fewer ways for the same thing to look different.

- `ResourceList` rows share one trailing layout: action, "…", chevron (a row that opens something always has the chevron). Inside a `DetailSheet` the list is flat. An item with only `href` is a plain anchor even when `linkAs` is a router Link.
- `AppShell` `user.name` is optional: with no name the email shows once; avatar initials come from letters only. The nav `attention` badge is warning-toned with an "N need attention" tooltip.
- `ChoiceGroup` is compact radio rows, not cards.
- `Alert` leads with its tone's icon; the destructive tone no longer colours the whole text.
- `CodeBlock` always wraps long lines; its `wrap` prop is removed.

## 4.0.0-next.13

Round 4 (desktop leftovers): fewer ways for the same thing to look different.

- `FormActions` is as wide as a field (the one form width), so Cancel and the primary button sit under the inputs instead of at the page edge.
- Status shows once: `StatusBadge` (and `ResourceList` `status`, `DetailPage` `state`, `DetailSheet` `status`) takes a tone or `{ tone, label }`. gui fixes the five tones; the label is the app's domain word from a short typed map ("Done", "Denied"). Don't repeat it in meta or facts.
- `ResourceList` items take `toggle` (`{ label, checked, onChange }`): one trailing labelled `Switch` per row. New `Switch` primitive (Radix, shadcn).
- `ResourceList` items take `badge` (a neutral tag after the title, e.g. "This browser").
- `DisclosureTrigger` is a normal section heading (small, medium weight), not tiny tracked uppercase.
- The page always shows its vertical scrollbar track, so the column does not shift between short and long pages (Safari before 18.2 ignores `scrollbar-gutter`).

## 4.0.0-next.12

Round 3 (desktop review of Approvals and the gateway): one more set of choices removed.

- One page width (`max-w-4xl`) for every template; `Page` takes `menu` (the "…" in the header, after the primary action). `FormActions` no longer has `menu`.
- `DetailPage` takes `state` (a StatusBadge under the title). `Facts` is one column everywhere and takes `code` for ids and client strings. New `MetaLine` joins metadata with "·".
- `StatusBadge` ok label is "OK". `StatusLine` takes `actions` (links after the sentence) instead of `action`.
- `ResourceList` rows: status beside the title, one truncated description, one meta line (`meta` and `timestamps`).
- New `DetailSheet` (fixed header with name, status and close; padded body; optional footer) replaces `Sheet`/`SheetClose` in the public API.
- `Field` always stacks its label above the control and marks only optional fields (`optional`); no asterisk. `DialogFooter` has no shaded band.
- The default `Button` is clearly muted when disabled. `AppShell` nav `badge` became `attention` (a count of things needing attention).

## 4.0.0-next.11

- `ResourceList` items take `onOpen` (a whole-row button with a chevron that opens a sheet or dialog on the same page); `FormActions` takes `form` for a dialog footer outside its `<form>`.

## 4.0.0-next.10

Fixes from the phone review of Approvals and the gateway: fewer choices again.

- Sheet is full width on a phone and wraps its content (no offset, no bleed-through, no clipped inputs).
- Added `FormActions` (one fixed slot: Cancel, primary last; destructive actions in a confirming "…" menu), `ChoiceGroup` (one value in a form; replaces Tabs/ToggleGroup as a setting), `Timestamp`, `OverflowMenu`.
- `ResourceList`: `timestamp` became `timestamps` (labelled Date/ISO values in one format); actions trail on the title line at every width; a row with `href`/`to` is a whole-row link with a chevron.
- Removed `FormGridActions` (use `FormActions`).
- `Facts` stack label over value at every width. `SectionHeader` has a `link` slot. `AuthScreen` buttons are full width.

## 4.0.0-next.9

Fewer choices, so apps cannot drift apart (his rule: consistency comes from a smaller gui).

- Added `ResourceList` (data in, layout out: title, description, status, timestamp, one primary action, overflow menu whose destructive items confirm; Polaris ResourceList, Primer) and `StatusBadge` with the fixed `Status` set `ok | attention | failing | off | pending` (Atlassian Lozenge, Primer StateLabel); `StatusDot` and `StatusLine` take the same set.
- `ListPage` takes data (`items`, `search`, `filters`, `tabs`, `count`, `empty`, `pagination`) and no children. Page templates take `action` (one primary action) instead of `actions`, and no `className` or `style`.
- `Button` has two public styles, `default` and `outline`, and no `size`, `wrap` or `className`; `Badge` is stock shadcn (`default`, `secondary`, `outline`).
- `AppShell` requires `user` with `name` and `email`; the avatar falls back to initials. `Field` puts the label in a fixed column from `md` up and it never wraps; `FormPage` and `SettingsPage` share one width.
- Removed exports: `DataList`, `DataListItem`, `ListRow`, `ListRowActions`, `ListRowContent`, `ListRowDescription`, `ListRowMeta`, `ListRowTitle`, `ListRowTrailing`, `listRowVariants`, `FilterBar`, `PageHeader`, `buttonVariants`, `badgeVariants`, `statusDotVariants`, and the Button `ghost`, `secondary`, `link`, `destructive` variants (destructive remains inside `ConfirmDialog`), the Badge `tone`, `dot`, `size` and status variants.
- `gui-check` E18 fails `className` or `style` on a gui component; E15 (ListRow density) is removed; E13 watches `action`.

## 4.0.0-next.8

- Agent instruction files (`CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, `.cursorrules`, `.cursor/rules`, `copilot-instructions.md`) are banned. `gui-check` rule A1 now fails when one exists in the target repo. Removed `gui-check agents` (`--install`) and the `consumer-agents.md` template and package export.

## 4.0.0-next.7

- One release method: a `v<version>` tag runs the shared `package-release.yml` from
  `shcallaway/lint` (check, build, `npm pack`) and attaches
  `shcallaway-gui-<version>.tgz` to the GitHub Release. Changesets, the publish
  to GitHub Packages and the prune workflow are gone (versions already on GitHub
  Packages stay). Install by pinning the release tarball URL.
- `gui-check` E6 reads the latest version from GitHub Releases, so it needs no registry token.

## 4.0.0-next.6

### Major Changes

- d29b0e6: One app shell. `AppShell` is shadcn's sidebar layout (collapsible sidebar with brand, grouped nav and the account menu in the footer, a sheet on a phone, header with the sidebar trigger and breadcrumb), built on a stock `Sidebar` primitive. `AppFrame`, `AppHeader`, `AppHeaderBrand`, `AppHeaderLink`, `AppAccountMenu`, `AppNav`, `AppSidebar*`, `AppFooter`, the `frame` prop (`tool`/`data`) and every page width option are removed.

  Page templates are now one per job on one fixed-width `Page`: `ListPage` (was `EntityListPage`), `DetailPage`, `SettingsPage`, `FormPage`, `ReportPage`, `AuthScreen`, plus `EmptyState`. `AppPage`, `MarketingPage`, `PageStack`, `PageTop` and the `Page` `archetype`/`rhythm`/`width` props are removed; breadcrumbs move from pages to `AppShell breadcrumb`. Content sites get `SiteShell`, `SiteHeader`, `SiteFooter` and `SitePage`; `DocsPage` is a content-site page. New `Skeleton` primitive. See "Migrating an app to AppShell" in docs/guidelines.md.

## 4.0.0-next.5

### Patch Changes

- fc65c85: `DecisionQueue` rows wrap long titles and the meta line (scope labels) onto extra lines instead of truncating them on phones.

## 4.0.0-next.4

### Patch Changes

- ecc4062: `AppFrame` content is a flex column and `AppFooter` uses `mt-auto`, so the footer sits at the bottom of the viewport on short pages instead of floating mid-screen.

## 4.0.0-next.3

### Patch Changes

- 629ed14: The `/html` renderer defines the stock Tailwind `--font-sans` / `--font-mono` stacks (pages rendered in the browser default serif without them) and uses shadcn sizes: 16px body, 14px secondary text and code.

## 4.0.0-next.2

### Minor Changes

- b3cacba: `Prose` gets `variant="reading"` (and `.gui-prose[data-variant="reading"]` for the `/html` renderers): the scale for notes and articles read at length, with a 17/28 body, a 40rem measure and filled surfaces instead of ruled boxes. The default prose is unchanged.
- ddd043b: Stock shadcn/ui theme is the default: new-york, neutral, default radius, light and dark following the OS, values copied from shadcn's theming docs. Radix scales, Inter/JetBrains Mono and the house body sizing are removed; `fonts.css` is now a no-op and the `font` option of the `/html` renderers is gone.

## 4.0.0-next.1

### Patch Changes

- a01cd56: Default border colour is the `border` token (shadcn/ui base), not `currentColor`.

## 4.0.0-next.0

### Major Changes

- 5e13974: Adopt best-in-class practice.

  - Components are re-based on shadcn/ui's stock look (Radix primitives): `Button`, `Card`, `Input`, `Textarea`, `Select`, `Checkbox`, `Badge`, `Alert`, `Tabs`, `ToggleGroup`, `Tooltip`, `Dialog`, `DropdownMenu`, `Toast`. The public API is unchanged. `Badge` `default` is now the solid primary badge (shadcn); use `secondary` for the grey one. `Button` `ghost` now fills on hover; `ghost-destructive` is deprecated.
  - Tokens are layered: Radix 12-step base scales, shadcn functional names, component tokens. Identity (indigo accent, Inter) lives only in token values. Default radius is 0.625rem.
  - Golden screens are no longer a CI gate or a baseline set: they are `Examples/*` stories, copyable page examples. `gui-check` no longer has V1 and `check:visual` is gone.
  - New `guidelines.md` (Storybook: Introduction → Guidelines, package export `@shcallaway/gui/guidelines.md`) with Do / Don't per component; `consumer-agents.md` is now a short pointer to it.
  - Chromatic workflow for component stories (non-blocking, off until configured).

## 3.0.1

### Patch Changes

- df78fc0: Keep list row titles readable when the trailing value wraps, and give sibling row actions room below the content.

## 3.0.0

### Major Changes

- 8607571: Frame owns width, and every slot has one meaning.

  - `AppFrame frame="tool" | "data"` (960 / 1200px) sets one width for the header, every page and the footer. Removed: `AppFrame`/`AppHeader` `width`, page template `layout` and `size`, `Page` `size`/`layout`, `AppFooter` `layout`/`size`, the `PageLayout`/`PageSize` types and `pageLayoutClasses`/`pageSizeClasses`. `bunx gui-codemod --write` removes the props. Choose the frame once per app, then install the new consumer block with `bunx gui-check agents --install` and run `bunx gui-check --ratchet`.
  - Components own measure: `Prose`, `PageDescription`, `SectionDescription` cap at reading width, `Field` at form width; `Facts` lays out in columns; `FilterBar` search spans the list; `CodeBlock` has no height cap (`scroll` opts in); `SettingsSection` is stacked at every width.
  - The header never wraps: tabs move into the menu sheet when they do not fit; `AppAccountMenu` is an avatar button whose menu holds the email and Sign out (children are menu items).
  - New: `StatusLine`, `ActionMessage`, `ActionBar`, `ListRowTrailing`, `DecisionQueue`, `useAction`, `isUserCancel`; golden screens `Golden/Approval queue`, `Golden/Frame tool`, `Golden/Frame data` (replacing `Golden/Aligned reading` and `Golden/Aligned canvas`).
  - gui-check E12-E17 and the consumer agent rules for the layout and meaning contracts. `/html` pages use the same frame token.
  - Keyboard and accessibility: the overflow sheet returns focus to its opener, the account menu is named and keyboard operable, and each queue control names the item it acts on.

## 2.4.0

### Minor Changes

- 0c366cd: Align narrow React pages and HTML setup content to the shared header edge while retaining their reading measures. Add a page-root alignment ratchet and narrow/wide visual goldens. Document pending-first layouts with capped history previews.

## 2.3.0

### Minor Changes

- 2aa36ce: Keep page frames stable across short and scrolling routes, modal scroll lock and loading states. Hide breadcrumbs on exact app navigation destinations and check consumers for layout drift.

## 2.2.0

### Minor Changes

- a791397: Separate DataList and HTML setup rows with space instead of rules. Use the optional `divided` prop for dense, table-like DataLists. Use filled badges, code blocks, and stats without visible nested outlines while preserving card outlines and control focus states.

## 2.1.0

### Minor Changes

- 8390a3b: Improve button hover contrast in React and standalone HTML. Embed Inter in standalone pages with an opt-out, quiet the default badge and avoid double-wrapped nav counts, keep dialog actions in view, and default AppPage to compact spacing. Keep existing dividers, outlines, and grey destructive ghost actions.

## 2.0.1

### Patch Changes

- e30a358: Document how to verify and share a GitHub Release tarball install.

## 2.0.0

### Major Changes

- 1298432: 2.0.0 removes everything that was deprecated in 1.x. Every consumer reported zero uses of these names before they were deleted (`gui-check` E2 over 32 repos).

  Removed aliases: `PageHeading` (use `PageHeader`), `SectionTitle` (`SectionHeader` with `title`; the mono variant of `sectionTitleVariants` is gone), `Modal` and `ModalProps` (`Dialog` with `title`), `StatusToast` (`Toast variant="pill"`), `CenteredPage`, `AuthPage` and `AppContainer` (`Page archetype="centered|auth|container"`), `AppShell` and `AppShellProps` (`AppFrame` with `nav`), and the `muted` and `destructive` tones of `StatusDot` (`neutral`, `danger`).

  Removed with no replacement, because no app used them: `CommandPalette`, `CommandMenu`, `useCommandPaletteShortcut`, `Popover` (and its parts), `Switch` and `switchVariants`, `RadioGroup` and `RadioGroupItem`, `Skeleton`. The three Radix dependencies behind them are dropped.

  New: `gui-codemod` (`bunx gui-codemod [dir] [--write]`) rewrites the one-to-one renames in an app that still has them and lists the rest. `gui-check` counts `AuthStatus` as a page template (E7). `gui-check-layout` applies its "no outer margin" rule to `PageHeader`. gui's own CI now runs `gui-check --ratchet` and the golden screenshot diff as failing checks.

## 1.0.0

### Major Changes

- 53153c0: 1.0.0. The design system is stable: layered source (primitives, components, compositions, layouts), named tokens, one component per job, page templates with golden screens, and the `/html` renderers. Nothing is removed in this release; every deprecated alias keeps working until 2.0.0.

  From 1.0.0 a caret range follows minor releases, so consumers stop silently missing them, and a minor never breaks an API or a look.

  Adds `gui-check`, the enforcement kit (report-only, `--ratchet` fails only on growth): raw colour/size/motion literals, deprecated imports, local duplicates of gui components, `dark:` utilities, stale gui pin, route files without a page template, golden screens without a baseline, and `gui-check agents` to install the shared agent rules (`@shcallaway/gui/consumer-agents.md`) into a consumer's `AGENTS.md`. The golden screens get committed screenshot baselines (390 and 1440, dark and light) and a diff script, `bun run check:visual`.

## 0.30.0

### Minor Changes

- 8865185: Page templates and golden screens. Nothing is removed; every existing export keeps its props.

  - `MarketingPage` (hero: `eyebrow`, `title`, `description`, `actions`, `media`), `AppPage` (`breadcrumbs`, `title`, `description`, `actions`, `meta`, `tabs`, `lead`, `status`, `error`, `onRetry`), `EntityListPage` (`filters`, `status` empty / no-results / loading / error, `pagination`), `ReportPage` (`window`, `stats`) and `DetailPage` (`facts`, `related`) are templates now. `AppPage` and `MarketingPage` render the same markup as before when none of the new props are passed.
  - New parts: `FilterBar`, `Pagination`, `StatStrip`, `Facts`, `SettingsSection`, and `ListRowDescription`; `ListRow` takes `asChild` so a whole row can be a link.
  - `Page` and `AppPage` take `layout="full"`; `AppFrame` takes `width="full"` to lift the 1200px cap.
  - The six mock-first items from 0.28 are decided: `SectionTitle` now renders the sans heading (`font="mono"` keeps the old look); `Toast` card tone border is stronger (60% instead of 40%); `ListRow active` adds a leading bar to the tint, which alone could not be told from hover; `DialogContent size="lg"` is `max-w-xl` (was `max-w-lg`, 64px wider than the default); `AppFrame nav` badge and icon placement and the `CopyField` look are kept as built.
  - Storybook gains a `Golden` layer: home, Drive files, distro catalog, usage report and MCP setup, composed only from the public API. Prose steps space a `CopyField` followed by a `CodeBlock`.

## 0.29.0

### Minor Changes

- f5b95e7: Long-form docs and server-rendered pages from one set of tokens.

  - `Prose`, `ProseCallout`, `ProseStep` and `ProseSteps` (compositions) and the `DocsPage` layout: header, in-page contents, previous and next.
  - `@shcallaway/gui/html` now renders `renderDocsPage`, `renderPortalPage`, `renderConsentPage` and `renderSetupPage` next to `renderStatusPage`. All of them inline one stylesheet generated from `theme.css` and the new `styles/prose.css` (light and dark by theme class or OS preference); the status page no longer keeps its own hand-written palette.
  - Live status contract for setup and portal pages: `status: { live }` makes the browser fetch the server's own `/health` (or a given endpoint) and replace the badge, instead of printing a build-time "pending". Connection rows can follow a field of the same response.
  - The `/html` bundle is built without the `"use client"` banner so Server Components can import it, and `dist/html.js` is checked to have no imports.
  - `theme.css` imports `prose.css`; `.gui-prose`, `.gui-callout` and `.gui-steps` are the classes.

## 0.28.0

### Minor Changes

- 9d360a9: One component per job. Nothing is removed and nothing renders differently: every old name is a deprecated alias that renders the same markup and warns once in development.

  - `PageHeader` (title, description, actions) replaces `PageHeading`; `SectionHeader` takes `title`, and `SectionTitle` stays monospace until the sans default is approved.
  - `Dialog` takes `title`, `description` and `footer` and renders the whole dialog (what `Modal` did); `DialogContent` gets a `size` variant. `ConfirmDialog` is a recipe on `Dialog`.
  - `Toast` takes `variant="pill"` (what `StatusToast` did) and a `tone`.
  - `Page` takes `archetype`, `size`, `layout`, `rhythm` and `width`; `AppPage`, `MarketingPage`, `CenteredPage`, `AuthPage` and `AppContainer` are aliases.
  - `Badge`, `Alert`, `StatusDot` and `Toast` share a `tone` prop (neutral, info, success, warning, danger). `variant` still works; StatusDot's `muted` and `destructive` are aliases of `neutral` and `danger`.
  - `AppFrame` takes a `nav` model (`to`, `label`, `icon`, `badge`, plus `linkAs`, `isActive`, `navPlacement`) that renders the header links, the sidebar and the phone sheet. `navigation`, `mobileNavigation` and `sidebar` still work and win.
  - New `CopyField` (a read-only value with a Copy button) and a shared `useCopy` behind it and `CodeBlock`.
  - cva variants (`appSidebarLinkVariants`, `appHeaderLinkVariants`, `cardVariants`, `cardBodyVariants`, `listRowVariants`, `toastVariants`, `dialogContentVariants`, `pageVariants`) and `data-slot` / `data-state` hooks on the parts; `ListRow` gets opt-in `interactive` and `active`.
  - Deprecated, deleted in 2.0.0 unless an app adopts them (no app uses them): `CommandPalette`, `CommandMenu`, `Popover`, `Switch`, `RadioGroup`, `Skeleton`, and `AppShell` (use `AppFrame`).
  - Every export has a story; `bun run check:stories` reports gaps in CI.

## 0.27.1

### Patch Changes

- ff868c2: Fix: 0.27.0 shipped `@shcallaway/gui/tokens` without its `tokens.d.ts` (two tsup configs raced on `dist/`). The entry is now built in a second, sequential run, and the build fails when any file named by `exports` or `bin` is missing.

## 0.27.0

### Minor Changes

- c4379cf: Tokens, non-visual (no export removed or renamed):

  - Type roles: `text-2xs` (11px), `text-ui` (13px), `text-ui-lg` (15px). `cn` teaches tailwind-merge the new names. gui's own `text-[13px]`, `[11px]`, `[15px]` literals now use them; `text-[10px]` (below the legible floor) became `text-2xs`, so the small Badge and Kbd keycaps render 1px larger.
  - Motion: `duration-fast|normal|slow` read the `--duration-*` tokens, `ease-standard|emphasized` read `--ease-*`; components use them (`duration-150` became `duration-normal`, 140ms; `duration-[120ms]` became `duration-fast`, same value).
  - Semantic ladder, values mapped 1:1: `--surface-default|raised|overlay|sidebar|muted|secondary|accent`, `--text-default|muted|faint|on-action|on-secondary|on-accent`, `--border-default|control`, `--action-primary`, `--status-success|warning|info|danger` (+ `-foreground`, `danger-solid`), `--focus-ring`, plus `--scrim` for dialog and sheet backdrops (replaces their `dark:` utilities). Also Tailwind colours (`bg-surface-raised`, `text-text-muted`, `text-status-danger`).
  - Theme: with no class the page now follows `prefers-color-scheme`; `.dark` / `.light` on the root still force a mode. Apps that never set a class and want to stay light add `class="light"` to `<html>`.
  - `@shcallaway/gui/tokens` (and `/tokens.json`): React-free generated export of every colour per theme (as authored and as sRGB hex), the ladder, shadows, radii, type roles, durations and easings. `bun run tokens` regenerates it and the `prefers-color-scheme` block of `theme.css` from the one CSS source; the build fails when either is stale.
  - `bun run check:literals`: report-only count of raw colour, size and motion literals (baseline committed).

## 0.26.2

### Patch Changes

- 00455e7: Reorganize `src/` into primitives, components, compositions and layouts. No API, prop or visual change: every export and subpath keeps its name and import path.

## 0.26.1

### Patch Changes

- 54d386b: Touch hit areas no longer cause sideways scroll: icon buttons are a real 44px on touch screens (instead of 40px + a wider invisible hit area), table sort headers extend their hit area vertically only, and a new `tap-target-y` utility covers controls that sit flush against a horizontal scroll container's edge.

## 0.26.0

### Minor Changes

- c0348cf: Mobile/touch ergonomics. Adds a `touch:` variant (coarse pointers only; desktop density unchanged) and a `tap-target` utility (invisible ≥44px hit area). On touch screens: Input/Select/Textarea and the command palette use 16px text (stops iOS focus zoom) and taller heights; Button, icon buttons, checkboxes, radios, switches, tabs, toggle groups, AppHeader menu button/links, sidebar nav items, dropdown items, dialog/sheet/toast close buttons, toast actions, table sort headers and disclosure summaries get ≥44px hit areas. Raw `<input>/<select>/<textarea>` get 16px text on touch via the base layer. Bottom sheets pad for the home indicator. Badges keep short words whole when squeezed in narrow table columns (no more "share|d").

## 0.25.1

### Patch Changes

- b0a1fd1: Light/dark audit fixes (WCAG AA text contrast + consistency):

  - Status badges (success/warning/destructive/info) mix their text toward the foreground so 11px labels clear 4.5:1 in light mode.
  - `Button` `link` text and solid `destructive` fill meet AA in both themes (new additive `--destructive-solid` token; light `--destructive` nudged to #cc3535).
  - `Kbd` uses the `faint` token so chips on popover/muted surfaces stay legible in dark.
  - `SectionLabel` count uses full `muted-foreground` (was /80, below AA).
  - `Alert` default variant uses the hairline `border-border` instead of Tailwind v4's currentColor default.
  - Sortable `TableHead` no longer overflows the table's scroll container.

## 0.25.0

### Minor Changes

- 9627f35: Linear-style visual refresh (round 3, final) — additive only.

  - New `CommandPalette` (⌘K dialog) and `CommandMenu` (inline) with grouped results, filtering (label + `keywords`), arrow/Home/End/Enter handling, disabled items, empty state and Kbd shortcut chips; `useCommandPaletteShortcut()` toggles on ⌘K / Ctrl+K.
  - `DropdownMenuItem` gains an optional `shortcut` prop (array → Kbd chips, node → muted text); new `DropdownMenuShortcut`.
  - Table: `TableHead` `sort` / `onSort` (button affordance + `aria-sort`), `checkbox` column prop on `TableHead`/`TableCell`, `TableRow` `selected`, `Table` `stickyHeader` + `containerClassName`, and `TableSkeletonRows`. Selected rows get a subtle indigo tint.
  - Forms: new `Switch` (sm/default) and `RadioGroup`/`RadioGroupItem` (Radix); `Checkbox` supports `checked="indeterminate"`; native `Select` gets a quiet chevron (`select-chevron` utility) and themed options; `selectVariants` is now exported.
  - Overlays: new `Tooltip` (+ `shortcut` chips, `TooltipProvider`), `Popover` on the menu surface; `Toast` moves to the popover surface and gains `ToastAction` / `ToastClose`.
  - theme.css sets `color-scheme` per theme so native controls (select popups, scrollbars) match light/dark.
  - Storybook: Introduction page with component index, indigo sidebar selection, new stories for every addition.

## 0.24.0

### Minor Changes

- ee8ad89: Linear-style refresh, round 2.

  - Tabs and ToggleGroup: compact 32px recessed rail; the selected segment lifts onto a raised surface with a faint border and brighter label (readable in dark). Inset focus rings; icon slots.
  - AppHeader / AppShell: faint divider under the header, 13px medium nav items, slightly lighter sidebar surface (`bg-sidebar`), indigo active indicator on `AppSidebarLink` (plus primary-tinted icon), right-aligned tabular `trailing` counts, tidier mobile sheet nav.
  - Badge: pill shape, new `neutral` variant, tinted borders on status variants, and an additive `dot` prop for a leading status dot. `BadgeProps` is now exported.
  - StatusDot: faint same-hue halo. SectionLabel: 11px uppercase tracked with a tabular count.
  - Table: dense 32px rows, faint dividers, row hover, 12px medium headers, and an additive `numeric` prop on `TableHead`/`TableCell`. ListRow/DataList: denser rows and subtler dividers.
  - StatValue: now sans with tabular numerals; additive `mono` prop keeps the previous look.
  - New `Kbd` / `KbdGroup` components for keyboard-shortcut chips.
  - New tokens: `--sidebar`, `--surface-selected`, `--border-subtle`, `--shadow-selected`.
  - Storybook: dark by default, themed manager UI, rebuilt Typography foundations, new Tabs stories and Patterns/Command Palette.

## 0.23.0

### Minor Changes

- a9893f1: Linear-style visual refresh (visual only, no API changes): dark-first near-black canvas with luminance-stepped surfaces, translucent hairline borders, a single indigo accent for primary actions and focus rings, Inter `cv01`/`ss03` alternates with tighter heading tracking, sans page titles, crisper elevation tokens, softer focus treatment on form controls, and 120–200ms transitions.

## 0.22.0

### Minor Changes

- 58faf50: Add `StatusDot` and `SecretReveal` compositions, and a framework-free `@shcallaway/gui/html` subpath (`renderStatusPage`, `escapeHtml`) for server-rendered status pages in the house style.

  `AppHeader` now dismisses its mobile navigation sheet when a link inside it is followed, so client-side router links behave like full page loads.

  `AppHeaderBrand` accepts `asChild` so the brand can be a home link.

## 0.21.0

### Minor Changes

- d5010a2: Standardize page rhythm, headerless card padding, and responsive field/action layouts. Buttons now keep ordinary action labels intact by default and expose explicit wrapping for unusually long labels. The layout checker now catches project-owned page rhythm, headerless `CardContent`, and direct field/action rows.

## 0.20.0

### Minor Changes

- 897a20f: Standardize application geometry with a shared outer frame and semantic default, canvas, and reading page layouts. AppFrame now leaves route layout ownership to AppPage, and the package includes a layout regression checker.

## 0.19.0

### Minor Changes

- 871b445: Add standardized application, marketing, authentication, navigation, account,
  section, data-list, and toast compositions with approved responsive page-width
  profiles.

## 0.18.1

### Patch Changes

- 73a9af0: Hide AppHeader desktop navigation at mobile sizes when a mobile navigation sheet is provided.

## 0.18.0

### Minor Changes

- 16e1b87: Add responsive app-shell, mobile navigation, page-heading, auth, tabs, breadcrumbs, code-block, stat, confirm-dialog, and structured empty-state compositions.

## 0.17.17

### Patch Changes

- b8789f2: Keep disabled child links inert in buttons and headers, and long dropdown menus within the available viewport height.

## 0.17.16

### Patch Changes

- 4f37421: Forward Modal refs and dialog content props to the underlying content element.
- 41e331a: Forward Sheet refs to the underlying dialog content element.
- 3af1441: Allow long button labels to wrap within their container without overflowing.

## 0.17.15

### Patch Changes

- 43095ea: Allow sheets to block automatic dismissal while an action is pending.

## 0.17.14

### Patch Changes

- 2a0ef96: Keep long field and disclosure labels readable and contained.

## 0.17.13

### Patch Changes

- 4bce7d5: Keep long dropdown labels and items contained within narrow viewports.

## 0.17.12

### Patch Changes

- 51b52ac: Keep long page, alert, loading, and empty-state copy contained in narrow layouts.

## 0.17.11

### Patch Changes

- 77d6c32: Keep long dialog titles and descriptions contained within the viewport.

## 0.17.10

### Patch Changes

- 6d707fe: Keep long section labels and metadata contained in narrow layouts.

## 0.17.9

### Patch Changes

- 52f2456: Reflect a disabled field control in its associated label styling.

## 0.17.8

### Patch Changes

- f31d976: Allow SectionLabel to render an h4 for nested dashboard sections.

## 0.17.7

### Patch Changes

- 88ab6b3: Strengthen light-theme focus contrast and use consistent two-pixel focus rings across controls, menus, navigation, and overlay close actions.

## 0.17.6

### Patch Changes

- 7d7d8a1: Keep long card titles, descriptions, content, and badge labels contained in narrow layouts.

## 0.17.5

### Patch Changes

- c1204b8: Keep long status toast messages contained and readable on narrow viewports.

## 0.17.4

### Patch Changes

- ca21e05: Keep AppHeader navigation items intact while horizontally scrolling on narrow screens and expose a configurable navigation landmark label.

## 0.17.3

### Patch Changes

- 81bcb48: Keep long field and alert feedback contained, and mirror a child control's required state in its field label.

## 0.17.2

### Patch Changes

- 2aad9d8: Make Select fill its field container by default while preserving explicit compact width overrides.

## 0.17.1

### Patch Changes

- f3bd22c: Default Button to type="button" so ordinary actions do not accidentally submit their containing form.

## 0.17.0

### Minor Changes

- 00e312e: Allow DialogContent and Modal consumers to block automatic dismissal while an action is pending.

## 0.16.1

### Patch Changes

- 3753a3b: Prevent long link, list-row, and toolbar content from forcing horizontal overflow.

## 0.16.0

### Minor Changes

- 4f4a596: Add explicit live-region control to Alert so static guidance does not announce as a status change.

## 0.15.0

### Minor Changes

- 237d11f: Add responsive form-grid actions and optional semantic heading levels for card titles.

## 0.14.1

### Patch Changes

- d6cb4b9: Harden disabled child buttons, required and invalid form fields, close-button targets, and safe-area toast placement.

## 0.14.0

### Minor Changes

- 02be0c7: Add reusable alert actions and scrollable toggle groups, and improve app-header navigation semantics.

## 0.13.1

### Patch Changes

- dfd0bb0: Improve responsive cards, dialogs, sheets, and compact toolbars; strengthen status contrast; and remove duplicate loading announcements.

## 0.13.0

### Minor Changes

- 3736807: Add responsive page, stack, inline, toolbar, compact-panel, typography, status-toast, fully padded card-body, form-grid, disclosure, and structured list-row primitives. Improve AppHeader and SectionLabel responsiveness and semantics, raise faint-text contrast, synchronize system theme, and honor reduced-motion preferences globally.

## 0.12.0

### Minor Changes

- c713e23: Add the primitives apps kept hand-rolling:

  - **Field** — composes Label + control + hint + error, auto-wiring the id,
    `htmlFor`, `aria-invalid`, and `aria-describedby`. Replaces the
    `<div><Label/><Input/></div>` boilerplate.
  - **FieldError** — inline validation text that renders nothing when empty.
  - **Modal** — controlled `title`/`onClose` wrapper over the Dialog primitives.
  - **LoadingState** — centered spinner + label for section/page loading.

  All shipped with stories and interaction tests.

- c713e23: P2/P3 — token foundation and DX polish:

  **Tokens (theme.css)**

  - Add `--info` / `--info-foreground` color tokens (blue, light + dark)
  - Add semantic shadow tokens `--shadow-raised`, `--shadow-floating`, `--shadow-overlay` as CSS custom properties with dark-mode overrides; exposed as Tailwind utilities via `@theme inline`
  - Add motion tokens `--duration-fast` (100ms), `--duration-normal` (150ms), `--duration-slow` (250ms), `--ease-standard`, `--ease-emphasized` as Tailwind utilities via `@theme`

  **Components**

  - **Alert** — add `success` and `info` variants; correct ARIA: only `destructive` fires `aria-live="assertive"`, other variants use `polite`
  - **Badge** — add `info` variant; add `size` scale (`sm` / `default` / `lg`)
  - **Button** — add `loading` prop: shows an inline `Spinner`, sets `disabled` + `aria-busy`, keeps children visible
  - **Avatar** — add `name` prop: derives initials (first + last initial, max 2 chars) and a deterministic pastel background color from the name string

  **Foundations pages**

  - Color: add `--info` / `--info-foreground` to the palette
  - Shape & Elevation: replace raw Tailwind shadow steps with the three owned semantic tokens
  - Typography: add Motion section documenting duration and easing tokens

## 0.11.0

### Minor Changes

- 477787b: Add the primitives apps kept hand-rolling:

  - **Field** — composes Label + control + hint + error, auto-wiring the id,
    `htmlFor`, `aria-invalid`, and `aria-describedby`. Replaces the
    `<div><Label/><Input/></div>` boilerplate.
  - **FieldError** — inline validation text that renders nothing when empty.
  - **Modal** — controlled `title`/`onClose` wrapper over the Dialog primitives.
  - **LoadingState** — centered spinner + label for section/page loading.

  All shipped with stories and interaction tests.

## 0.10.0

### Minor Changes

- 6e06080: P0 hardening: fix the worst accessibility and quality gaps.

  - **Sheet** is now built on Radix Dialog — it gains a real focus trap,
    focus-on-open, return-focus, and an accessible name (new `title` prop),
    replacing the hand-rolled portal that had none. Same `open`/`onClose`/`side` API.
  - **Alert** now uses variant-aware live-region semantics (assertive `role="alert"`
    for destructive/warning, polite `role="status"` for informational) so
    dynamically-shown alerts are announced.
  - **Table** headers now carry `scope="col"`.
  - **Checkbox** checkmark SVG is marked decorative (`aria-hidden`).
  - Added test + lint infrastructure: vitest + Testing Library interaction tests
    (Checkbox, Dialog, Sheet, Alert, Button), Biome lint/format, and wired both
    into CI.

## 0.9.0

### Minor Changes

- d492cc3: Add an icon system and Storybook Foundations documentation. Icons are now
  available from the new `@shcallaway/gui/icons` subpath (a re-export of
  `lucide-react`, kept external so consumers tree-shake). Storybook gains a
  Foundations section — Overview, Icons, Color, Shape & Elevation, and Typography —
  that renders the live design tokens as specimens in both themes.

## 0.8.0

### Minor Changes

- d4fdc08: Add six new primitives: Textarea, Checkbox, ToggleGroup (segmented control), Spinner, Dialog (centered modal), and DropdownMenu. The Radix-backed ones (Checkbox, ToggleGroup, Dialog, DropdownMenu) follow the existing CVA + `cn` conventions and use the library's design tokens.

## 0.7.0

### Minor Changes

- 4de0ce1: Input and Select gain a `size` prop mirroring Button's scale — `sm` (h-7,
  inline/table density), `default` (h-8), `lg` (h-9) — so density choices are
  made with the system's vocabulary instead of ad-hoc height/padding
  classNames. The native `size` attribute is shadowed; use `className` widths
  for character-width sizing.

## 0.6.0

### Minor Changes

- 8431ca2: Quiet-interaction patterns, closing the remaining warp/busytown divergences:

  - Button gains `ghost-destructive` — destructive actions stay muted until
    hovered, so lists of rows don't read as walls of red.
  - Input gains a `ghost` variant (muted background, no border/shadow,
    background lifts to card on focus) — the house toolbar-search treatment.
  - Label defaults to muted-foreground so form labels stop competing with
    section labels.
  - New ListRow: the house list row (rounded, py-3.5, muted-background hover,
    150ms transition).

## 0.5.0

### Minor Changes

- 828533d: House defaults: encode the settled design decisions as component defaults so
  apps stop overriding at call sites.

  - Button: default size is now h-8 px-3 at 13px (old default available as
    size="lg"); ghost variant is quiet — text-color hover, no background;
    all transitions at 150ms.
  - Input/Select: h-8 at 13px; Select gains a `ghost` variant for
    toolbar/filter use (transparent chrome, muted text, text-color hover).
  - Badge: px-1.5 py-0.5 at 11px.
  - Label: 13px.
  - AppHeader: sticky with translucent blur, inner max-w-[1200px] px-6
    container; AppHeaderLink pills at 13px with bg-muted active state; new
    AppHeaderBrand (15px semibold tracking-tight).

## 0.4.0

### Minor Changes

- 91c29d9: Add AppHeader + AppHeaderLink: the house app shell (slim full-width top bar,
  hairline border, brand/nav/right slots, quiet pill for the active nav item).

## 0.3.0

### Minor Changes

- 1a8680b: House style: theme.css now sets the shared typefaces (Inter Variable /
  JetBrains Mono stacks) and base-layer polish (14px body, inverted selection,
  tabular numerals in mono contexts, pointer cursors on buttons, quiet
  scrollbars), plus a `faint` text tier below muted-foreground. New opt-in
  `@shcallaway/gui/fonts.css` export loads the font files. New
  components: EmptyState and SectionLabel.

## 0.2.1

### Patch Changes

- bce81b3: theme.css now carries `@source "./"` so Tailwind scans the package's compiled
  JS automatically. Consumers no longer need (and should remove) their own
  `@source` path into node_modules — those paths silently no-op when the
  package manager nests or hoists the package differently.

## 0.2.0

### Minor Changes

- c550077: Add Select, Badge, Avatar, Table, Skeleton, Separator, and Sheet components; add success/warning color tokens (light + dark) and move Alert's warning variant onto them.

## 0.1.0

### Minor Changes

- 85584bd: Add Input, Label, Card (with Header/Title/Description/Content/Footer), and Alert (default/destructive/warning) components.
