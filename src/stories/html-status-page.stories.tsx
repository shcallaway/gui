import type { Meta, StoryObj } from "@storybook/react-vite";

import { renderStatusPage, type StatusPageOptions } from "../html";
import {
  deadHealthUrl,
  HtmlFrame,
  liveAnswer,
  phone390,
  themeOf,
} from "./_helpers";
import { longToken } from "./_html-fixtures";

const meta = {
  title: "Layouts/HTML pages/Status page",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "renderStatusPage: a one-screen message for OAuth callbacks and setup errors, with optional next steps and actions.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const base: StatusPageOptions = {
  brand: "spotify-mcp",
  tone: "success",
  title: "Spotify connected",
  message: "You can close this window.",
};

const page = (
  overrides: Partial<StatusPageOptions> = {},
  frame: { theme?: "light" | "dark"; height?: number } = {},
  fixture: StatusPageOptions = base,
): Story => ({
  render: (_args, { globals }) => (
    <HtmlFrame
      title="Status page"
      height={frame.height ?? 420}
      html={renderStatusPage({
        ...fixture,
        theme: frame.theme ?? themeOf(globals),
        ...overrides,
      })}
    />
  ),
});

export const Default: Story = page();

const { brand: _brand, message: _message, ...bare } = base;

export const Empty: Story = page(
  {
    tone: "neutral",
    title: "Nothing to do here",
  },
  {},
  bare,
);

export const ErrorState: Story = page({
  tone: "danger",
  title: "This sign-in can't continue",
  message: "The server no longer has this client's registration.",
  items: [
    "Remove the server from your client.",
    "Add it again so the client registers afresh.",
  ],
  actions: [
    { label: "Open the setup guide", href: "/docs", variant: "primary" },
  ],
});

export const Warning: Story = page({
  tone: "warning",
  title: "Setup is not finished",
  message: "Sign-in is not enabled on this server yet.",
});

export const WithLiveStatus: Story = page({
  status: { live: { url: liveAnswer({ status: "ok" }) } },
  tone: "info",
  title: "Server status",
  message: "Checked from your browser, not from the build.",
});

export const Unreachable: Story = page({
  status: { live: { url: deadHealthUrl } },
  tone: "info",
  title: "Server status",
  message: "Checked from your browser, not from the build.",
});

export const LongText: Story = page(
  {
    title: longToken,
    message: `A message with ${longToken} in it.`,
    items: [longToken],
  },
  { height: 520 },
);

export const Mobile390: Story = { ...phone390, ...page({}, { height: 520 }) };

export const Light: Story = page({}, { theme: "light" });

export const Dark: Story = page({}, { theme: "dark" });
