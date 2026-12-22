import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../primitives/button";

/**
 * Two styles: `default` (the page's one primary action) and `outline`
 * (everything else). No sizes and no other variants; row actions live in a
 * ResourceList, and the destructive style exists only inside ConfirmDialog.
 */
const meta = {
  title: "Primitives/Button",
  component: Button,
  tags: ["autodocs"],
  args: { children: "Button" },
  argTypes: {
    variant: { control: "select", options: ["default", "outline"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Outline: Story = { args: { variant: "outline" } };

export const Loading: Story = { args: { loading: true, children: "Saving" } };

export const Disabled: Story = { args: { disabled: true } };

export const AsLink: Story = {
  render: () => (
    <Button asChild>
      <a href="#docs">Open docs</a>
    </Button>
  ),
};

export const LongLabel: Story = {
  render: () => (
    <div className="w-48">
      <Button variant="outline">A very long action label that must fit</Button>
    </div>
  ),
};
