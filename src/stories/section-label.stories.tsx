import type { Meta, StoryObj } from "@storybook/react-vite";

import { SectionLabel } from "../primitives/section-label";

const meta = {
  title: "Primitives/SectionLabel",
  component: SectionLabel,
  tags: ["autodocs"],
} satisfies Meta<typeof SectionLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <SectionLabel className="w-96">Waiting</SectionLabel>,
};

export const WithCount: Story = {
  render: () => (
    <SectionLabel className="w-96" count={4}>
      Waiting
    </SectionLabel>
  ),
};

export const WithRightSlot: Story = {
  render: () => (
    <SectionLabel
      className="w-96"
      count={12}
      right={<span>updated 2m ago</span>}
    >
      Sessions
    </SectionLabel>
  ),
};

export const NestedHeading: Story = {
  args: { children: "Members", count: 4, headingLevel: 4 },
};

export const LongContent: Story = {
  args: {
    children: "LongUnbrokenSectionNameThatMustStayInsideItsContainer",
    right: "LongUnbrokenMetadataThatMustWrap",
  },
  decorators: [
    (Story) => (
      <div className="w-52">
        <Story />
      </div>
    ),
  ],
};
