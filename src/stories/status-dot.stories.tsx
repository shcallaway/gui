import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatusDot } from "../primitives/status-dot";

const meta = {
  title: "Primitives/StatusDot",
  component: StatusDot,
  tags: ["autodocs"],
} satisfies Meta<typeof StatusDot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { status: "ok" } };

export const WithLabel: Story = {
  args: { status: "ok", children: "Healthy" },
};

export const Statuses: Story = {
  args: { status: "ok" },
  render: () => (
    <div className="flex flex-col gap-2">
      <StatusDot status="ok">Healthy</StatusDot>
      <StatusDot status="attention">Needs attention</StatusDot>
      <StatusDot status="failing">Failing</StatusDot>
      <StatusDot status="pending">Pending</StatusDot>
      <StatusDot status="off">Off</StatusDot>
    </div>
  ),
};
