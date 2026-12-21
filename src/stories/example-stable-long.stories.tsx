import type { Meta, StoryObj } from "@storybook/react-vite";
import { StablePage } from "./example-stable-short.stories";

const meta = {
  title: "Examples/Stable long",
  component: StablePage,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof StablePage>;
export default meta;
export const Default: StoryObj<typeof meta> = { args: { long: true } };
