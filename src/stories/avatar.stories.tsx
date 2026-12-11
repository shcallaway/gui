import type { Meta, StoryObj } from "@storybook/react-vite";

import { Avatar } from "../primitives/avatar";

const meta = {
  title: "Primitives/Avatar",
  component: Avatar,
  tags: ["autodocs"],
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initials: Story = { args: { children: "SH" } };

export const Image: Story = {
  args: {
    src: "https://github.com/shcallaway.png",
    alt: "shcallaway",
    size: 40,
  },
};

export const Tinted: Story = {
  render: () => (
    <div className="flex gap-2">
      {["SH", "MI", "DE"].map((initials, i) => (
        <Avatar
          key={initials}
          size={28}
          style={{
            background: `hsl(${i * 120} 42% 90%)`,
            color: `hsl(${i * 120} 45% 32%)`,
          }}
        >
          {initials}
        </Avatar>
      ))}
    </div>
  ),
};
