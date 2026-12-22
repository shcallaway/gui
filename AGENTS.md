# AGENTS.md: shcallaway/gui

`@shcallaway/gui` is a shared React design system built with Tailwind v4 and Radix. Its [Storybook](https://gui.sherwoodcallaway.com) documents the public API. Keep existing consumers working: do not rename package exports.

## Layout (read `src/introduction.mdx` first; it is the rule per folder)
- `src/{primitives,components,compositions,layouts}`: one file per export, imports only go down (lib < primitives < components < compositions < layouts). `src/index.ts` is the only barrel.
- `src/styles/theme.css`: the only owner of colour, type, radius, motion. Generated from it: `src/tokens.ts`, `src/html/theme-css.generated.ts` (run `bun run tokens`; CI fails when stale).
- `src/stories/<name>.stories.tsx`: the story is the spec. Titles are `<Layer>/<Name>`; reference screens are `Examples/*` (`example-*.stories.tsx`).
- Entry points: `.` (components), `/html` (React-free page renderers), `/tokens`, `/icons`, `/theme.css`, `/fonts.css`; bins `gui-check`, `gui-check-layout` and `gui-codemod`.

## Before you add or change anything
1. Look for an existing component: Storybook `Primitives`, `Components`, `Compositions`, `Layouts`, `Examples`. One job, one component. Do not add a second way to do something; extend the existing one.
2. A page-level change: open the nearest template (`ListPage`, `DetailPage`, `SettingsPage`, `FormPage`, `ReportPage`, `DocsPage`, `AuthScreen`) and its example first. New UI that changes hierarchy needs the same self-review: build it in Storybook, screenshot it, compare with the examples.
3. A new thing goes in the layer that matches its job (`Where a new thing goes` in `introduction.mdx`), with a story for rest, empty, error, long text, 390px, light and dark.

## Rules
- On a page with things waiting for the user, those come first; logs/history are capped and link out to a full view.
- The shell owns the frame (`AppShell` only): pages never take a width prop; components cap their own measure. Every slot and tone has one meaning (`Meaning contracts` in `introduction.mdx`); when you add a slot, document its meaning and, if it is mechanically checkable with low false positives, a gui-check rule.
- Tokens only. No hex/rgb/oklch, Tailwind palette classes, `text-[Npx]`, `duration-[..]`, `dark:` utilities, or text under 11px in `src/` (outside `styles/` and `foundations/`). Add the token first.
- Non-breaking inside a major: never remove or rename an export or prop. Deprecate with JSDoc `@deprecated` + `deprecated.ts` notice; removal only in the next major, with `scripts/codemod.mjs` updated for any one-to-one rename.
- Light and dark both work (no class = OS preference).
- No unit tests, ever (no `*.test.*`, vitest, testing-library). Verify with `bun run lint` (shared lint, format, types, knip), `typecheck`, `build`, `build-storybook`, `bun run gui-check`, and screenshots.
- Use your own Git identity for contributions; never force-push a shared branch.

## Checks (the ratchet fails CI)
- `bun run check:ratchet` (CI) = `node scripts/gui-check.mjs --ratchet`; `bun run gui-check` prints the counts: E1 literals, E3 `dark:`, E4 exports without a story, E5 tiny text. Consumer-only rules (E2, E6-E17) run in each app; E16 is advisory. Baseline: `.gui-check-baseline.json`. After removing violations run `node scripts/gui-check.mjs --write-baseline` and commit.
- Every UI PR: screenshots at 390 + 1440, dark + light, in the description.

## Releasing
- Tags, not changesets (the one release method, see the lint README, Releasing): bump `version` in `package.json` and add a `## <version>` section to `CHANGELOG.md` in the PR; after merge, tag `v<version>` and push the tag. `release.yml` attaches `shcallaway-gui-<version>.tgz` to the GitHub Release; consumers pin that URL. Confirm with `gh release view v<version> -R shcallaway/gui --json assets`.
- Consumers' agent rules come from `docs/consumer-agents.md` (shipped as `dist/consumer-agents.md`). Edit that file, never a consumer's copy; consumers refresh with `bunx gui-check agents --install`.
- From 1.0.0 a caret range floats minors, so a minor must stay visually and API compatible.
