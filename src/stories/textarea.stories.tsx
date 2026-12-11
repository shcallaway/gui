import type { Meta, StoryObj } from "@storybook/react-vite";

import { Label } from "../primitives/label";
import { Textarea } from "../primitives/textarea";

const meta = {
  title: "Primitives/Textarea",
  component: Textarea,
  tags: ["autodocs"],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { placeholder: "Type your caption…", rows: 3 },
};

export const WithLabel: Story = {
  render: () => (
    <div className="grid w-80 gap-1.5">
      <Label htmlFor="msg">Message</Label>
      <Textarea id="msg" placeholder="Say something…" rows={4} />
    </div>
  ),
};

export const Ghost: Story = {
  args: { variant: "ghost", placeholder: "Quiet until focus…", rows: 3 },
};
