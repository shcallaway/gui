import type { Meta, StoryObj } from "@storybook/react-vite";

import { Badge } from "../primitives/badge";

/** A short neutral label. For a resource's status use StatusBadge. */
const meta = {
  title: "Primitives/Badge",
  component: Badge,
  tags: ["autodocs"],
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: "Badge" } };
export const Secondary: Story = {
  args: { variant: "secondary", children: "member" },
};
export const Outline: Story = {
  args: { variant: "outline", children: "codex" },
};

export const LongLabel: Story = {
  render: () => (
    <div className="w-40">
      <Badge variant="outline">
        a-very-long-unbroken-organization-name-that-must-wrap
      </Badge>
    </div>
  ),
};
