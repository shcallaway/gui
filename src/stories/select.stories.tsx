import type { Meta, StoryObj } from "@storybook/react-vite";

import { Label } from "../primitives/label";
import { Select } from "../primitives/select";

const meta = {
  title: "Primitives/Select",
  component: Select,
  tags: ["autodocs"],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Select defaultValue="all">
      <option value="all">All agents</option>
      <option value="claude-code">claude-code</option>
      <option value="codex">codex</option>
    </Select>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Select disabled>
      <option>Disabled</option>
    </Select>
  ),
};

export const WithLabel: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="privacy">Prompt privacy</Label>
      <Select id="privacy" defaultValue="team">
        <option value="team">team — members see raw prompts</option>
        <option value="summaries-only">summaries only</option>
      </Select>
    </div>
  ),
};
