import type { Meta, StoryObj } from "@storybook/react-vite";

import { MetaLine } from "../components/meta-line";

const meta = {
  title: "Components/MetaLine",
  component: MetaLine,
  tags: ["autodocs"],
} satisfies Meta<typeof MetaLine>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Pieces are joined by "·"; empty ones are skipped. */
export const Default: Story = {
  args: { items: ["OAuth", "12 operations", null, "Checked 7 min ago"] },
};
