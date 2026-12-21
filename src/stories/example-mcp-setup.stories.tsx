import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  AppFrame,
  AppHeaderBrand,
  Badge,
  Button,
  CodeBlock,
  CopyField,
  DocsPage,
  ProseCallout,
  ProseStep,
  ProseSteps,
} from "../index";
import { phone390 } from "./_helpers";

/**
 * Reference screen: an MCP server's setup guide. A docs page with a contents
 * rail, numbered steps with copyable values, and the server's live status in
 * the header. The server-rendered twin is `renderSetupPage` in `/html`.
 * Composed only from gui templates and components.
 */
const meta = {
  title: "Examples/MCP setup",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const url = "https://ledger-mcp.example.com/mcp";

const toc = [
  { id: "token", title: "Create a token" },
  { id: "add", title: "Add the server" },
  { id: "link", title: "Link your accounts" },
  { id: "verify", title: "Check the connection" },
];

function Setup({
  connection = "connected",
  endpoint = url,
}: {
  connection?: "connected" | "unreachable";
  endpoint?: string;
}) {
  return (
    <AppFrame brand={<AppHeaderBrand>Ledger MCP</AppHeaderBrand>}>
      <DocsPage
        title="Connect Ledger MCP"
        description="Give a coding agent read access to your accounts, transactions, investments and liabilities."
        actions={
          <Button asChild>
            <a href="#account">Open account</a>
          </Button>
        }
        meta={
          connection === "connected" ? (
            <Badge tone="success" dot>
              Server connected
            </Badge>
          ) : (
            <Badge tone="danger" dot>
              Server unreachable
            </Badge>
          )
        }
        toc={toc}
        previous={{ label: "Overview", href: "#overview" }}
        next={{ label: "Tools and scopes", href: "#tools" }}
      >
        <ProseSteps>
          <ProseStep title="Create a token">
            <p id="token">
              Open <strong>Access tokens</strong> and create one with the{" "}
              <code>accounts:read</code> scope. It is shown once.
            </p>
          </ProseStep>
          <ProseStep title="Add the server">
            <p id="add">
              Paste the URL into any client that speaks Streamable HTTP and send
              the token as a bearer header.
            </p>
            <CopyField label="server URL" value={endpoint} />
            <CodeBlock
              label="Claude Code"
              value={`claude mcp add --transport http ledger ${endpoint} \\\n  --header "Authorization: Bearer ***"`}
            />
          </ProseStep>
          <ProseStep title="Link your accounts">
            <p id="link">
              The first call opens Ledger Link in your browser. Choose the
              institution and approve read-only access.
            </p>
            <ProseCallout tone="warning" title="Use your own token">
              The operator token authenticates the server itself. Never paste it
              into a client.
            </ProseCallout>
          </ProseStep>
          <ProseStep title="Check the connection">
            <p id="verify">
              Ask the agent to list your accounts. A <strong>401</strong> means
              the token is missing or revoked; a <strong>403</strong> means it
              lacks the scope.
            </p>
          </ProseStep>
        </ProseSteps>
      </DocsPage>
    </AppFrame>
  );
}

export const Default: Story = { render: () => <Setup /> };

export const Phone390: Story = { ...phone390, render: () => <Setup /> };

export const Unreachable: Story = {
  render: () => <Setup connection="unreachable" />,
};

export const LongText: Story = {
  render: () => (
    <Setup endpoint="https://a-deliberately-long-unbroken-subdomain-that-keeps-going.example.com/mcp/a-path-that-also-keeps-going-and-going" />
  ),
};
