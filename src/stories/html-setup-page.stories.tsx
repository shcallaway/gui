import type { Meta, StoryObj } from "@storybook/react-vite";

import { renderSetupPage, type SetupPageOptions } from "../html";
import {
  HtmlFrame,
  phone390,
  deadHealthUrl,
  liveAnswer,
  themeOf,
} from "./_helpers";
import { setupFixture, longToken } from "./_html-fixtures";

const meta = {
  title: "Layouts/HTML pages/Setup page",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "renderSetupPage: setup and status for a hosted server. The status badge is never frozen at build time: with live set the browser asks the server (default /health) and replaces the badge with the answer. Connections can bind to a field of the same response.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const page = (
  overrides: Partial<SetupPageOptions> = {},
  frame: { theme?: "light" | "dark"; height?: number } = {},
  fixture: SetupPageOptions = setupFixture,
): Story => ({
  render: (_args, { globals }) => (
    <HtmlFrame
      title="Setup page"
      height={frame.height}
      html={renderSetupPage({
        ...fixture,
        theme: frame.theme ?? themeOf(globals),
        ...overrides,
      })}
    />
  ),
});

const connected = liveAnswer({
  status: "ok",
  connections: { spotify: "connected" },
});

export const Default: Story = page({
  status: { live: { url: connected } },
  connections: [
    {
      label: "Spotify",
      description: "Premium account for playback control.",
      state: { tone: "neutral", label: "Checking" },
      liveField: "connections.spotify",
      action: { label: "Reconnect", href: "/connect/spotify" },
    },
  ],
});

const {
  status: _status,
  connections: _connections,
  notice: _notice,
  troubleshooting: _troubleshooting,
  endpoint: _endpoint,
  ...bare
} = setupFixture;

export const Empty: Story = page(
  {
    steps: [
      {
        title: "Add the endpoint to your client",
        blocks: ["Ask whoever runs this server for its address and a token."],
      },
    ],
  },
  {},
  bare,
);

export const NeedsSetup: Story = page({
  status: {
    live: {
      url: liveAnswer({
        status: "setup_required",
        message:
          "Sign-in is not enabled yet. You cannot create a token until the operator turns it on.",
      }),
    },
  },
  notice: {
    tone: "warning",
    title: "Invitation only",
    text: "An email that has not been invited will not receive a sign-in link.",
  },
});

export const ErrorState: Story = page({
  status: { live: { url: deadHealthUrl } },
  connections: [
    {
      label: "Spotify",
      state: { tone: "danger", label: "Needs attention" },
      description: "Spotify rejected the saved authorization.",
      action: {
        label: "Reconnect",
        href: "/connect/spotify",
        variant: "primary",
      },
    },
  ],
});

export const LongText: Story = page({
  title: longToken,
  endpoint: { url: `https://example.com/${longToken}/mcp` },
  notice: { tone: "info", text: `A notice containing ${longToken}.` },
  connections: [
    {
      label: longToken,
      description: longToken,
      state: { tone: "success", label: "Connected" },
      action: { label: "Reconnect", href: "/connect" },
    },
  ],
  troubleshooting: [{ problem: longToken, fix: longToken }],
});

export const Mobile390: Story = {
  ...phone390,
  ...page({ status: { live: { url: connected } } }, { height: 1100 }),
};

export const Light: Story = page(
  { status: { live: { url: connected } } },
  { theme: "light", height: 1000 },
);

export const Dark: Story = page(
  { status: { live: { url: connected } } },
  { theme: "dark", height: 1000 },
);
