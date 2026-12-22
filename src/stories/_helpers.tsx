import type { Decorator } from "@storybook/react-vite";

/**
 * Renders a story inside a 390px column, the width of the phone the house UI
 * is designed against, so the state is visible on any canvas, in Docs and in
 * a screenshot. Spread it onto a story: `{ ...phone390, render: ... }`.
 */
const withPhoneColumn: Decorator = (Story) => (
  <div className="w-[390px] max-w-full">
    <Story />
  </div>
);

export const phone390 = {
  decorators: [withPhoneColumn],
  globals: { viewport: { value: "phone390", isRotated: false } },
};

/**
 * Shows a server-rendered `/html` page the way a browser would: its own
 * document in an iframe, so its stylesheet, theme rule and script run
 * unchanged. The page follows the Storybook theme toolbar unless the story
 * forces `theme`.
 */
/** A handler that does nothing, for stories whose callbacks are not the point. */
export function noop(): void {
  return undefined;
}

export function HtmlFrame({
  html,
  height = 760,
  title,
}: {
  html: string;
  height?: number | undefined;
  title: string;
}) {
  return (
    <iframe
      title={title}
      srcDoc={html}
      sandbox="allow-scripts"
      className="block w-full rounded-lg border border-border bg-background"
      style={{ height }}
    />
  );
}

/** A story's resolved Storybook theme, `dark` when the toolbar has none. */
export function themeOf(globals: Record<string, unknown>): "light" | "dark" {
  return globals.theme === "light" ? "light" : "dark";
}

/** A JSON answer a live-status story can fetch without a server. */
export const liveAnswer = (body: unknown) =>
  `data:application/json,${encodeURIComponent(JSON.stringify(body))}`;

/** A health URL that never answers, for the unreachable state. */
export const deadHealthUrl = "https://health.invalid/health";
