import type { Meta, StoryObj } from "@storybook/react-vite";

import { Separator } from "../primitives/separator";

const meta = {
  title: "Primitives/Separator",
  component: Separator,
  tags: ["autodocs"],
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: () => (
    <div className="w-64">
      <p className="text-sm">Above</p>
      <Separator className="my-3" />
      <p className="text-sm">Below</p>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div className="flex h-6 items-center gap-3 text-sm">
      <span>Board</span>
      <Separator orientation="vertical" />
      <span>People</span>
      <Separator orientation="vertical" />
      <span>Stats</span>
    </div>
  ),
};
