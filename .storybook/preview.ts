import type { Preview } from "@storybook/react-vite";
import { withThemeByClassName } from "@storybook/addon-themes";

import { guiTheme } from "./gui-theme";

import "./preview.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: { disable: true },
    viewport: {
      options: {
        phone390: {
          name: "Phone 390px",
          styles: { width: "390px", height: "844px" },
          type: "mobile",
        },
      },
    },
    docs: { theme: guiTheme },
    options: {
      storySort: {
          method: "alphabetical",
          order: [
            "Introduction",
            "Foundations",
            "Primitives",
            "Components",
            "Compositions",
            "Layouts",
            "Examples",
          ],
        },
    },
  },
  decorators: [
    withThemeByClassName({
      themes: {
        light: "light",
        dark: "dark",
      },
      defaultTheme: "dark",
    }),
  ],
};

export default preview;
