import type { Meta, StoryObj } from "@storybook/react-vite";

import { renderConsentPage, type ConsentPageOptions } from "../html";
import { HtmlFrame, phone390, themeOf } from "./_helpers";
import { consentFixture, longToken } from "./_html-fixtures";

const meta = {
  title: "Layouts/HTML pages/Consent page",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "renderConsentPage: the OAuth consent screen. It always shows the client id and where access is sent, offers exactly Approve (primary) and Deny, and can ask for a server token.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const page = (
  overrides: Partial<ConsentPageOptions> = {},
  frame: { theme?: "light" | "dark"; height?: number } = {},
  fixture: ConsentPageOptions = consentFixture,
): Story => ({
  render: (_args, { globals }) => (
    <HtmlFrame
      title="Consent page"
      height={frame.height}
      html={renderConsentPage({
        ...fixture,
        theme: frame.theme ?? themeOf(globals),
        ...overrides,
      })}
    />
  ),
});

export const Default: Story = page();

const { resource: _resource, ...bare } = consentFixture;

export const Empty: Story = page(
  {
    client: { id: "mcp_9f2c41d0a7" },
    grants: "Everything this server's tools can do.",
    form: { action: "/oauth/decide", hidden: { request_id: "req_1" } },
  },
  {},
  bare,
);

export const ErrorState: Story = page({
  error: "That token is not valid. Check it and try again.",
});

export const LongText: Story = page({
  client: { name: longToken, id: `mcp_${longToken}` },
  destination: `https://${longToken}.example.com`,
  grants: [
    { label: longToken, description: longToken },
    { label: "Create and edit notes", description: "Inside the vault only." },
  ],
});

export const Mobile390: Story = {
  ...phone390,
  ...page({}, { height: 820 }),
};

export const Light: Story = page({}, { theme: "light" });

export const Dark: Story = page({}, { theme: "dark" });
