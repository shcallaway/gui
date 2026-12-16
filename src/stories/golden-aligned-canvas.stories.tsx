import type { Meta, StoryObj } from "@storybook/react-vite";
import { AlignedPage } from "./golden-aligned-reading.stories";

const meta = {
  title: "Golden/Aligned canvas",
  component: AlignedPage,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AlignedPage>;
export default meta;
export const Default: StoryObj<typeof meta> = { args: { wide: true } };
