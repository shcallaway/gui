import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatusDot } from "../primitives/status-dot";

const meta = {
  title: "Primitives/StatusDot",
  component: StatusDot,
  tags: ["autodocs"],
} satisfies Meta<typeof StatusDot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { tone: "success" } };

export const WithLabel: Story = {
  args: { tone: "success", children: "Connected" },
};

export const Tones: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <StatusDot tone="success">Connected</StatusDot>
      <StatusDot tone="warning" pulse>
        Starting…
      </StatusDot>
      <StatusDot tone="danger">Error</StatusDot>
      <StatusDot tone="info">Syncing</StatusDot>
      <StatusDot tone="neutral">Disabled</StatusDot>
    </div>
  ),
};
