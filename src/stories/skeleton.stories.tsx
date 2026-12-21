import type { Meta, StoryObj } from "@storybook/react-vite";

import { Skeleton } from "../primitives/skeleton";

/** shadcn/ui skeleton: a pulsing block for content that has not loaded. */
const meta = {
  title: "Primitives/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-24 w-full max-w-md" />
    </div>
  ),
};
