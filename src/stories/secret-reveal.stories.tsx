import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlock } from "../components/code-block";
import { SecretReveal } from "../compositions/secret-reveal";

const meta = {
  title: "Compositions/SecretReveal",
  component: SecretReveal,
  tags: ["autodocs"],
} satisfies Meta<typeof SecretReveal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Token created",
    value: "mcpg_3f9a1c2e7b4d4a0f9e8c7b6a5d4c3b2a",
  },
};

export const WithFollowUp: Story = {
  args: {
    title: "Token created",
    value: "mcpg_3f9a1c2e7b4d4a0f9e8c7b6a5d4c3b2a",
  },
  render: (args) => (
    <SecretReveal {...args}>
      <CodeBlock
        label="Connect Claude Code"
        value={`claude mcp add --transport http mcp-gateway https://api.example.com/mcp --header "Authorization: Bearer ${args.value}"`}
        wrap
      />
    </SecretReveal>
  ),
};
