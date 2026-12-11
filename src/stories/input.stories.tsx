import type { Meta, StoryObj } from "@storybook/react-vite";

import { Label } from "../primitives/label";
import { Input } from "../primitives/input";

const meta = {
  title: "Primitives/Input",
  component: Input,
  tags: ["autodocs"],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { placeholder: "you@example.com", type: "email" },
};

export const Disabled: Story = {
  args: { placeholder: "Disabled", disabled: true },
};

export const Ghost: Story = {
  args: { variant: "ghost", placeholder: "Search…" },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-3">
      <Input size="sm" placeholder="sm — inline/table density" />
      <Input placeholder="default" />
      <Input size="lg" placeholder="lg" />
    </div>
  ),
};

export const WithLabel: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" placeholder="you@example.com" />
    </div>
  ),
};
