import type { Meta, StoryObj } from "@storybook/react-vite";

import { Checkbox } from "../primitives/checkbox";

const meta = {
  title: "Primitives/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { defaultChecked: true },
};

export const WithLabel: Story = {
  render: () => (
    <label htmlFor="auto-links" className="flex items-center gap-2 text-sm">
      <Checkbox id="auto-links" defaultChecked /> Enable auto-links
    </label>
  ),
};

export const Disabled: Story = {
  args: { disabled: true, defaultChecked: true },
};
