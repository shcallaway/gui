import type { Meta, StoryObj } from "@storybook/react-vite";

import { Badge } from "../primitives/badge";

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
export const Destructive: Story = {
  args: { variant: "destructive", children: "error" },
};
export const Success: Story = {
  args: { variant: "success", children: "active" },
};
export const Warning: Story = {
  args: { variant: "warning", children: "needs you" },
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

export const Neutral: Story = {
  args: { variant: "neutral", children: "frontend" },
};

export const StatusPills: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="success" dot>
        Operational
      </Badge>
      <Badge variant="warning" dot>
        Degraded
      </Badge>
      <Badge variant="destructive" dot>
        Failing
      </Badge>
      <Badge variant="info" dot>
        Deploying
      </Badge>
      <Badge variant="neutral" dot>
        Paused
      </Badge>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Badge>Badge</Badge>
        <Badge variant="secondary">member</Badge>
        <Badge variant="outline">codex</Badge>
        <Badge variant="neutral">frontend</Badge>
        <Badge variant="neutral">v0.24.0</Badge>
      </div>
      <div className="flex flex-wrap gap-2">
        <Badge variant="success" dot>
          active
        </Badge>
        <Badge variant="warning" dot>
          needs you
        </Badge>
        <Badge variant="destructive" dot>
          error
        </Badge>
        <Badge variant="info" dot>
          syncing
        </Badge>
      </div>
      <div className="flex flex-wrap gap-2">
        <Badge variant="success">active</Badge>
        <Badge variant="warning">needs you</Badge>
        <Badge variant="destructive">error</Badge>
        <Badge variant="info">syncing</Badge>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Badge size="sm" variant="neutral">
          sm
        </Badge>
        <Badge variant="neutral">default</Badge>
        <Badge size="lg" variant="neutral">
          lg
        </Badge>
      </div>
    </div>
  ),
};
