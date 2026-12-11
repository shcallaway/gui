# GUI

GUI is a React design system for building dashboards and web apps. It includes
components built on Radix, Tailwind CSS v4 design tokens, page templates, and
React-free HTML renderers for server-rendered pages.

[Browse the live Storybook](https://gui.sherwoodcallaway.com) for component
examples, layouts, and design guidelines.

## Install

### From a GitHub Release (no token needed)

Pick a version from [Releases](https://github.com/shcallaway/gui/releases) and
install its `.tgz` asset directly. Replace `VERSION` with that release's
version number (without the `v` prefix):

```sh
# Set VERSION to the release number first.
: "${VERSION:?Set VERSION to a release number}"
npm install "https://github.com/shcallaway/gui/releases/download/v${VERSION}/shcallaway-gui-${VERSION}.tgz"
```

Tarball installs pin an exact version. To upgrade, install the asset from a
newer release. Commit the updated `package.json` and lockfile so teammates
and CI install the same tarball. To verify which version is installed, run
`npm ls @shcallaway/gui`.

### From GitHub Packages

The package is `@shcallaway/gui` on GitHub Packages, not the public npm registry.
If you have package access, create a project `.npmrc`:

```ini
@shcallaway:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GH_PACKAGES_TOKEN}
```

Set `GH_PACKAGES_TOKEN` in your environment to a GitHub classic personal access
token with `read:packages`, then run `npm install @shcallaway/gui` (or
`bun add @shcallaway/gui`). Never commit the token. In GitHub Actions, a repository
with package access can use `GITHUB_TOKEN` with `packages: read`.

## Use

`react`, `react-dom`, and `tailwindcss` (v4) are peer dependencies.

### Wire up Tailwind

In the project's global CSS:

```css
@import "tailwindcss";
@import "@shcallaway/gui/theme.css";
```

`theme.css` provides the design tokens and carries its own `@source`, so
Tailwind scans the package's compiled components automatically — do NOT add
your own `@source` path into node_modules (it silently no-ops when the
package manager nests or hoists the package differently than you guessed).
The theme follows the OS by default. Add `dark` or `light` to the document root to override it.

### Render a component

```tsx
import { Button } from "@shcallaway/gui";

<Button variant="outline" size="sm">Click me</Button>
```

### Server-rendered pages

Backends without a React frontend (setup guides, OAuth consent, "connected, you
can close this window") use the framework-free `html` subpath. Every page is a
complete document that inlines one stylesheet generated from `theme.css` and
`prose.css`, so colour, type and radius have a single owner, light and dark
(no class: the OS preference; `theme: "light" | "dark"` forces one):

| Renderer | For |
|---|---|
| `renderSetupPage` | An MCP server's setup and status page: header with a live health badge, endpoint to copy, notice, connect state per account, numbered guide, troubleshooting |
| `renderPortalPage` | Landing page: hero (title, one line, status, value to copy, one primary action) and sections of cards or prose |
| `renderDocsPage` | Documentation: header, in-page contents, long-form sections, previous and next |
| `renderConsentPage` | OAuth consent: client id and destination always shown, Approve and Deny, optional server-token field |
| `renderStatusPage` | One-screen message (callback result, error, next steps) |

```ts
import { renderSetupPage } from "@shcallaway/gui/html";

res.type("html").send(
  renderSetupPage({
    brand: "Spotify MCP",
    title: "Spotify MCP",
    description: "Connect your account, create a token, add the endpoint.",
    status: { live: true }, // the browser asks GET /health, see below
    endpoint: { url: "https://spotify-mcp.example.com/mcp" },
    connections: [{ label: "Spotify", state: { tone: "warning", label: "Not connected" },
      action: { label: "Connect", href: "/connect/spotify", variant: "primary" } }],
    steps: [
      { title: "Create a token", blocks: ["In **Access tokens**, create one. It is shown once."] },
      { title: "Add the endpoint", blocks: [{ kind: "code", label: "Claude Code", code: "claude mcp add ..." }] },
    ],
  }),
);
```

Copy is data, not HTML: a step's `blocks` take paragraphs (a bare string),
`list`, `code` (with a copy button), `callout`, `table`, `steps` and `heading`;
text accepts `` `code` ``, `**bold**` and `[links](url)` and everything else is
escaped. `html` is the escape hatch for trusted markup.

**Live status.** A page rendered at build time, or cached, must not print
"pending" as fact. Give `status` a `live` option and the page shows "Checking",
then the answer from the server itself (`LiveStatusOptions`): it fetches
`url` (default `/health`) with `accept: application/json`, reads `statusField`
(default `status`, dotted paths work) and maps ok, healthy, up, ready,
connected to success, degraded, pending, setup_required, needs_attention to
warning, error, down, failed to danger (override with `map`); `labelField` and
`messageField` supply a label and a sentence. A 2xx that is not JSON means
"Online"; a network error or non-2xx means "Unreachable". It re-checks every
`intervalMs` (default 30s) while the tab is visible and fires a `gui:status`
event on `document`. A connection row can follow a field of the same response
with `liveField: "connections.spotify"`.

`dist/html.js` has no imports (the build checks it), so a server that cannot
install the package may vendor that single file.

## Mobile and touch

Components are dense on desktop and grow on touch screens automatically:

- `touch:` variant — `@media (pointer: coarse)`. Library controls use it for
  16px text (prevents iOS focus zoom) and taller heights; use it in apps for
  touch-only sizing, e.g. `touch:min-h-10`.
- `tap-target` utility — adds an invisible ≥44×44px hit area via `::after`
  without changing the visual size. The element must be positioned
  (`relative`/`absolute`): `relative touch:tap-target`. Next to the edge of a
  horizontal scroll container (e.g. a table's last column) use
  `tap-target-y` (height only) or a real 44px size instead, otherwise the
  wider hit area adds a sliver of sideways scroll.
- Raw `<input>`, `<select>` and `<textarea>` get 16px text on touch screens
  from the base layer; a text-size utility on the element overrides it, so
  pair custom sizes with `touch:text-base`.
- Wide tables: hide secondary columns below `sm` (`hidden sm:table-cell`) and
  truncate the primary cell (`w-full max-w-0` + `truncate`) rather than
  letting row actions scroll off-screen.

## Develop locally

Use [Bun](https://bun.sh): `bun install --frozen-lockfile`, then `bun run dev`
for Storybook. Run `bun run lint`, `bun run typecheck`, and `bun run build`
before opening a PR. See the Storybook Introduction for the source layout and
visual check workflow.

To self-host Storybook, build it with `bun run build-storybook` and serve
`storybook-static/`, or use `Dockerfile.storybook`. Set the site hostname and
any access controls in your hosting platform.

## License

[MIT](LICENSE) © Sherwood Callaway.
