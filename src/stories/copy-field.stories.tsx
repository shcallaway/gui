import type { Meta, StoryObj } from "@storybook/react-vite";

import { Alert, AlertDescription } from "../primitives/alert";
import { CopyField } from "../components/copy-field";
import { Field } from "../components/field";
import { phone390 } from "./_helpers";

const meta = {
  title: "Components/CopyField",
  component: CopyField,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CopyField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: "MCP URL", value: "https://example.com/mcp" },
};

export const Empty: Story = { args: { label: "Token", value: "" } };

export const LongText: Story = {
  args: {
    label: "Connect command",
    value:
      "claude mcp add --transport http a-deliberately-long-server-name https://example.com/mcp/with/a/very/long/path/segment",
  },
};

export const ErrorState: Story = {
  args: { value: "" },
  render: () => (
    <div className="space-y-2">
      <CopyField label="MCP URL" value="https://example.com/mcp" />
      <Alert tone="danger">
        <AlertDescription>Clipboard access was blocked.</AlertDescription>
      </Alert>
    </div>
  ),
};

export const Mobile390: Story = { ...phone390, ...Default };

export const WithLabel: Story = {
  args: { value: "" },
  render: () => (
    <Field label="MCP URL" hint="Paste this into your client.">
      <CopyField label="MCP URL" value="https://example.com/mcp" />
    </Field>
  ),
};
