import type { Meta, StoryObj } from "@storybook/react-vite";

import { renderDocsPage, type DocsPageOptions } from "../html";
import {
  HtmlFrame,
  phone390,
  deadHealthUrl,
  liveAnswer,
  themeOf,
} from "./_helpers";
import { docsFixture, longToken } from "./_html-fixtures";

const meta = {
  title: "Layouts/HTML pages/Docs page",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "renderDocsPage: a server-rendered documentation page (header, in-page contents, prose, previous and next). The stylesheet is generated from theme.css, so it follows the theme class or the OS preference.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const page = (
  overrides: Partial<DocsPageOptions> = {},
  frame: { theme?: "light" | "dark"; height?: number } = {},
  fixture: DocsPageOptions = docsFixture,
): Story => ({
  render: (_args, { globals }) => (
    <HtmlFrame
      title="Docs page"
      height={frame.height}
      html={renderDocsPage({
        ...fixture,
        theme: frame.theme ?? themeOf(globals),
        ...overrides,
      })}
    />
  ),
});

export const Default: Story = page({
  status: { live: { url: liveAnswer({ status: "ok" }) } },
});

const { previous: _previous, next: _next, meta: _meta, ...bare } = docsFixture;

export const Empty: Story = page(
  {
    sections: [],
  },
  {},
  bare,
);

export const ErrorState: Story = page({
  status: { live: { url: deadHealthUrl } },
  sections: [
    {
      title: "Connection problems",
      blocks: [
        {
          kind: "callout",
          tone: "danger",
          title: "The server is not answering",
          text: "Requests to the endpoint time out. Check the status badge, then try again in a minute.",
        },
        "Nothing you configured has changed: the token and the endpoint stay valid.",
      ],
    },
  ],
});

export const LongText: Story = page({
  title: longToken,
  description: `A description that keeps going so the header has to wrap it, with ${longToken} inside.`,
  sections: [
    {
      title: longToken,
      blocks: [
        `A paragraph with ${longToken} in the middle of the sentence.`,
        { kind: "code", label: "A very long line", code: longToken.repeat(3) },
        {
          kind: "table",
          head: ["Name", "Value", "Notes"],
          rows: [
            [longToken, longToken, "wide cells scroll the table, not the page"],
          ],
        },
      ],
    },
    { title: "Second section", blocks: ["Short."] },
    { title: "Third section", blocks: ["Short."] },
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
