import type { Meta, StoryObj } from "@storybook/react-vite";
import { FramePage } from "./golden-frame-tool.stories";

const meta = {
  title: "Golden/Frame data",
  component: FramePage,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof FramePage>;
export default meta;
export const Default: StoryObj<typeof meta> = { args: { frame: "data" } };
