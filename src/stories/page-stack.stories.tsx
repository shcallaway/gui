import type { Meta, StoryObj } from "@storybook/react-vite";

import { PageStack } from "../layouts/page-stack";
import { Card, CardBody } from "../primitives/card";

/** Stacks the regions of a page with one shared rhythm. `Page` renders it. */
const meta = {
  title: "Layouts/PageStack",
  component: PageStack,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof PageStack>;

export default meta;
type Story = StoryObj<typeof meta>;

const card = (text: string) => (
  <Card>
    <CardBody>{text}</CardBody>
  </Card>
);

export const Compact: Story = {
  args: { rhythm: "compact", className: "p-4" },
  render: (args) => (
    <PageStack {...args}>
      {card("PageStack stacks regions with a shared rhythm")}
      {card("It is what Page renders for page, app and marketing")}
    </PageStack>
  ),
};
