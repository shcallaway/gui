import type { Meta, StoryObj } from "@storybook/react-vite";
import { FramePage } from "./example-frame-tool.stories";

const meta = {
  title: "Examples/Frame data",
  component: FramePage,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof FramePage>;
export default meta;
export const Default: StoryObj<typeof meta> = { args: { frame: "data" } };
