import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatusBadge } from "../components/status-badge";

/**
 * A resource's status from one fixed set: one colour and one label per key
 * (Atlassian Lozenge, Primer StateLabel).
 */
const meta = {
  title: "Components/StatusBadge",
  component: StatusBadge,
  tags: ["autodocs"],
  args: { status: "ok" },
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllStatuses: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <StatusBadge status="ok" />
      <StatusBadge status="attention" />
      <StatusBadge status="failing" />
      <StatusBadge status="off" />
      <StatusBadge status="pending" />
    </div>
  ),
};
