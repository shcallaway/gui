import type { Meta, StoryObj } from "@storybook/react-vite";

import { Label } from "../primitives/label";

const meta = {
  title: "Primitives/Label",
  component: Label,
  tags: ["autodocs"],
  args: { children: "Email address" },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Muted: Story = {
  args: {
    className: "text-muted-foreground text-xs",
    children: "Optional field",
  },
};

export const LongContent: Story = {
  args: {
    className: "block w-40",
    children: "LongUnbrokenFieldLabelThatMustWrapInsideTheContainer",
  },
};
