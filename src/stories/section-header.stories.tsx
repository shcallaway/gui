import type { Meta, StoryObj } from "@storybook/react-vite";

import { Alert, AlertDescription } from "../primitives/alert";
import { Button } from "../primitives/button";
import { SectionHeader } from "../compositions/section-header";
import { phone390 } from "./_helpers";

const meta = {
  title: "Compositions/SectionHeader",
  component: SectionHeader,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SectionHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Recent memories",
    description: "The last ten things you saved.",
    actions: <Button variant="outline">View all</Button>,
  },
};

export const Empty: Story = { args: { title: "Recent memories" } };

export const LongText: Story = {
  args: {
    title:
      "a-deliberately-long-unbroken-section-name-that-must-wrap-inside-the-column",
    description:
      "A long description that keeps going well past one line so the section header has to wrap it.",
    actions: <Button variant="outline">View all</Button>,
  },
};

export const ErrorState: Story = {
  render: () => (
    <div className="space-y-3">
      <SectionHeader
        title="Recent memories"
        actions={<Button variant="outline">Retry</Button>}
      />
      <Alert tone="danger">
        <AlertDescription>Could not load recent memories.</AlertDescription>
      </Alert>
    </div>
  ),
};

export const Mobile390: Story = { ...phone390, ...Default };

export const HeadingLevel: Story = {
  args: { title: "Nested group", level: 3 },
};
