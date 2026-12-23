# GUI

GUI is a React design system for developers building dashboards and web apps.

[![CI](https://github.com/shcallaway/gui/actions/workflows/ci.yml/badge.svg)](https://github.com/shcallaway/gui/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/shcallaway/gui)](https://github.com/shcallaway/gui/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

![The GUI app shell with a usage report, rendered from the live Storybook](docs/storybook-app-shell.png)

```sh
npm install https://github.com/shcallaway/gui/releases/download/v3.0.1/shcallaway-gui-3.0.1.tgz
```

## Install

```sh
npm install https://github.com/shcallaway/gui/releases/download/v3.0.1/shcallaway-gui-3.0.1.tgz
```

The tarball pins the version. There is no registry install: pin the release tarball. Browse the [live Storybook](https://gui.sherwoodcallaway.com) for components, layouts and design guidelines.

## Usage

Import Tailwind CSS v4 and the GUI theme in your global stylesheet:

```css
@import "tailwindcss";
@import "@shcallaway/gui/theme.css";
```

Render an outline button. [See the outline variant in Storybook](https://gui.sherwoodcallaway.com/?path=/story/primitives-button--outline).

```tsx
import { Button } from "@shcallaway/gui";

<Button variant="outline">Click me</Button>
```

For a complete page, compare the [report page story](https://gui.sherwoodcallaway.com/?path=/story/layouts-reportpage--dashboard) with its [source](src/stories/report-page.stories.tsx). For pages that do not use React, see the [HTML renderers](docs/usage.md#server-rendered-pages).

## How it works

React components built on Radix share Tailwind CSS v4 design tokens. The framework-free `@shcallaway/gui/html` entry point emits complete HTML documents with the same theme. See the [usage guide](docs/usage.md) for touch behavior, themes and Storybook hosting.

## Limitations

- React components require `react`, `react-dom` and Tailwind CSS v4. The HTML renderers cover specific page types, not the full React component library.
- A release tarball pins one version; to upgrade, install a new asset and update your lockfile.

## Development

```sh
bun install --frozen-lockfile
bun run typecheck && bun run lint && bun run build
```

PRs welcome; open an issue first for big changes.

Run `bun run dev` to open Storybook locally.

## Visual review

Component stories are reviewed in Chromatic: a person accepts each change and a visual change never fails the build (`exit-zero-on-changes`, `auto-accept-changes main`). The workflow in `.github/workflows/chromatic.yml` stays off until the `CHROMATIC_ENABLED` repository variable is `true` and a `CHROMATIC_PROJECT_TOKEN` secret exists. Accessibility checks run through the Storybook a11y addon.

## Status

Actively maintained

---

Built by [Sherwood Callaway](https://sherwoodcallaway.com). [MIT licensed](LICENSE).
