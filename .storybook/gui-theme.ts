import { create } from "storybook/theming";

/** Storybook chrome themed to match the library's dark (Linear-style) tokens. */
export const guiTheme = create({
  base: "dark",
  brandTitle: "gui design system",
  brandUrl: "https://github.com/shcallaway/gui",
  brandTarget: "_blank",

  colorPrimary: "#5e6ad2",
  colorSecondary: "#7170ff",

  appBg: "#0e0f10",
  appContentBg: "#08090a",
  appPreviewBg: "#08090a",
  appBorderColor: "rgba(255, 255, 255, 0.08)",
  appBorderRadius: 6,

  fontBase:
    '"Inter Variable", "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif',
  fontCode: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',

  textColor: "#f7f8f8",
  textInverseColor: "#08090a",
  textMutedColor: "#8a8f98",

  barBg: "#0e0f10",
  barTextColor: "#8a8f98",
  barSelectedColor: "#f7f8f8",
  barHoverColor: "#f7f8f8",

  buttonBg: "#191a1b",
  buttonBorder: "rgba(255, 255, 255, 0.08)",
  booleanBg: "#0f1011",
  booleanSelectedBg: "#28282c",

  inputBg: "#0f1011",
  inputBorder: "rgba(255, 255, 255, 0.1)",
  inputTextColor: "#f7f8f8",
  inputBorderRadius: 6,
});
