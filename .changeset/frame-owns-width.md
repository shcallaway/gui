---
"@shcallaway/gui": major
---

Frame owns width, and every slot has one meaning.

- `AppFrame frame="tool" | "data"` (960 / 1200px) sets one width for the header, every page and the footer. Removed: `AppFrame`/`AppHeader` `width`, page template `layout` and `size`, `Page` `size`/`layout`, `AppFooter` `layout`/`size`, the `PageLayout`/`PageSize` types and `pageLayoutClasses`/`pageSizeClasses`. `bunx gui-codemod --write` removes the props. Choose the frame once per app, then install the new consumer block with `bunx gui-check agents --install` and run `bunx gui-check --ratchet`.
- Components own measure: `Prose`, `PageDescription`, `SectionDescription` cap at reading width, `Field` at form width; `Facts` lays out in columns; `FilterBar` search spans the list; `CodeBlock` has no height cap (`scroll` opts in); `SettingsSection` is stacked at every width.
- The header never wraps: tabs move into the menu sheet when they do not fit; `AppAccountMenu` is an avatar button whose menu holds the email and Sign out (children are menu items).
- New: `StatusLine`, `ActionMessage`, `ActionBar`, `ListRowTrailing`, `DecisionQueue`, `useAction`, `isUserCancel`; golden screens `Golden/Approval queue`, `Golden/Frame tool`, `Golden/Frame data` (replacing `Golden/Aligned reading` and `Golden/Aligned canvas`).
- gui-check E12-E17 and the consumer agent rules for the layout and meaning contracts. `/html` pages use the same frame token.
- Keyboard and accessibility: the overflow sheet returns focus to its opener, the account menu is named and keyboard operable, and each queue control names the item it acts on.
