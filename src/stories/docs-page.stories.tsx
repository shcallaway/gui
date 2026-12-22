import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlock } from "../components/code-block";
import { StatusBadge } from "../components/status-badge";
import { ProseCallout } from "../compositions/prose";
import { DocsPage } from "../layouts/docs-page";
import { Alert, AlertDescription } from "../primitives/alert";
import { Button } from "../primitives/button";
import { phone390 } from "./_helpers";

const meta = {
  title: "Layouts/DocsPage",
  component: DocsPage,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof DocsPage>;

export default meta;
type Story = StoryObj<typeof meta>;

const longToken =
  "a-deliberately-long-unbroken-token-that-has-no-spaces-and-must-wrap-inside-its-column";

const toc = [
  { id: "before", title: "Before you start" },
  { id: "add", title: "Add the server" },
  { id: "scopes", title: "Scopes" },
  { id: "verify", title: "Verify the connection" },
];

const content = (
  <>
    <h2 id="before">Before you start</h2>
    <p>
      You need a personal MCP token from the <strong>Access tokens</strong>{" "}
      page. It is shown once, so copy it before you leave.
    </p>
    <ProseCallout tone="warning" title="Use your own token">
      The operator token authenticates the server itself. Never paste it into a
      client.
    </ProseCallout>
    <h2 id="add">Add the server</h2>
    <p>
      Add a remote server using Streamable HTTP and send the token as a bearer
      header.
    </p>
    <CodeBlock
      label="Claude Code"
      value={`claude mcp add --transport http spotify https://spotify-mcp.example.com/mcp \\\n  --header "Authorization: Bearer <YOUR_TOKEN>"`}
    />
    <h2 id="scopes">Scopes</h2>
    <p>A token carries only the scopes you tick. Start read-only.</p>
    <table>
      <thead>
        <tr>
          <th>Scope</th>
          <th>Allows</th>
          <th>Default</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <code>library:read</code>
          </td>
          <td>Saved tracks, albums and playlists</td>
          <td>On</td>
        </tr>
        <tr>
          <td>
            <code>playback:write</code>
          </td>
          <td>Play, pause, skip and queue</td>
          <td>Off</td>
        </tr>
      </tbody>
    </table>
    <h2 id="verify">Verify the connection</h2>
    <ul>
      <li>
        <strong>401</strong>: the token is missing, mistyped, expired or
        revoked.
      </li>
      <li>
        <strong>403</strong>: the token lacks the scope for that operation.
      </li>
    </ul>
  </>
);

const header = {
  title: "Connect an MCP client",
  description:
    "Add the server to Claude, Cursor or any client that speaks Streamable HTTP, then check it with one call.",
  actions: <Button>Open account</Button>,
  meta: (
    <>
      <span>Updated Nov 22</span>
      <span>4 min read</span>
    </>
  ),
};

export const Default: Story = {
  args: {
    ...header,
    toc,
    previous: { label: "Overview", href: "#" },
    next: { label: "Scopes and tokens", href: "#" },
    children: content,
  },
};

export const WithoutToc: Story = {
  args: {
    ...header,
    children: (
      <>
        <h2>Overview</h2>
        <p>
          A short page needs no table of contents: it has fewer than three
          sections.
        </p>
      </>
    ),
  },
};

export const Empty: Story = {
  args: {
    title: "Connect an MCP client",
    children: <p>No guide has been written for this server yet.</p>,
  },
};

export const ErrorState: Story = {
  args: {
    ...header,
    meta: <StatusBadge status="failing" />,
    prose: false,
    children: (
      <Alert tone="danger">
        <AlertDescription>
          Could not load the guide. Check your connection and try again.
        </AlertDescription>
      </Alert>
    ),
  },
};

export const LongText: Story = {
  args: {
    title: longToken,
    description: `A description with ${longToken} inside it so the header has to wrap.`,
    toc: [
      { id: "a", title: longToken },
      { id: "b", title: "Second" },
      { id: "c", title: "Third" },
    ],
    children: (
      <>
        <h2 id="a">{longToken}</h2>
        <p>Paragraph with {longToken} inside.</p>
        <pre>
          <code>{longToken.repeat(3)}</code>
        </pre>
        <h2 id="b">Second</h2>
        <p>Short.</p>
        <h2 id="c">Third</h2>
        <p>Short.</p>
      </>
    ),
  },
};

export const Mobile390: Story = { ...phone390, ...Default };
