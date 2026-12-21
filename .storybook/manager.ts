import { addons } from "storybook/manager-api";

import { guiTheme } from "./gui-theme";

/**
 * The sidebar has one uppercase root per layer
 * (Foundations, Primitives, Components, Compositions, Layouts) under a single
 * Introduction page, every root collapsed until opened. The order itself is
 * `storySort` in preview.ts.
 */
addons.setConfig({
  theme: guiTheme,
  sidebar: {
    showRoots: true,
    collapsedRoots: [
      "foundations",
      "primitives",
      "components",
      "compositions",
      "layouts",
      "examples",
    ],
  },
});
