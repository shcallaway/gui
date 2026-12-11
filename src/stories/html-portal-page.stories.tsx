import type { Meta, StoryObj } from "@storybook/react-vite";

import { renderPortalPage, type PortalPageOptions } from "../html";
import { portalFixture, longToken } from "./_html-fixtures";
import {
  HtmlFrame,
  phone390,
  deadHealthUrl,
  liveAnswer,
  themeOf,
} from "./_helpers";

const meta = {
  title: "Layouts/HTML pages/Portal page",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "renderPortalPage: a landing page with a left-aligned hero (title, one line, live status, the value to copy, one primary action) and sections of cards or prose.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const page = (
  overrides: Partial<PortalPageOptions> = {},
  frame: { theme?: "light" | "dark"; height?: number } = {},
): Story => ({
  render: (_args, { globals }) => (
    <HtmlFrame
      title="Portal page"
      height={frame.height}
      html={renderPortalPage({
        ...portalFixture,
        theme: frame.theme ?? themeOf(globals),
        ...overrides,
      })}
    />
  ),
});

export const Default: Story = page({
  status: { live: { url: liveAnswer({ status: "ok" }) } },
});

export const Empty: Story = page({
  sections: [],
  copy: undefined,
  actions: [{ label: "Sign in", href: "/login", variant: "primary" }],
});

export const ErrorState: Story = page({
  status: { live: { url: deadHealthUrl } },
});

export const Degraded: Story = page({
  status: {
    live: {
      url: liveAnswer({
        status: "degraded",
        message:
          "Spotify is rate limiting requests. Playback calls may fail for a few minutes.",
      }),
    },
  },
});

export const LongText: Story = page({
  title: longToken,
  description: `A description with ${longToken} inside it.`,
  copy: {
    label: "Endpoint",
    value: `https://example.com/${longToken}/mcp`,
  },
  sections: [
    {
      title: "What it can do",
      items: [
        { title: longToken, description: longToken, href: "/docs" },
        { title: "Short", description: "One line." },
        {
          title:
            "Another title that is long enough to wrap onto a second line in a narrow card",
          description: "Cards keep one height per row in the grid.",
        },
      ],
    },
  ],
});

export const Mobile390: Story = {
  ...phone390,
  ...page(
    { status: { live: { url: liveAnswer({ status: "ok" }) } } },
    { height: 900 },
  ),
};

export const Light: Story = page(
  { status: { live: { url: liveAnswer({ status: "ok" }) } } },
  { theme: "light" },
);

export const Dark: Story = page(
  { status: { live: { url: liveAnswer({ status: "ok" }) } } },
  { theme: "dark" },
);
