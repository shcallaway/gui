import type { Meta, StoryObj } from "@storybook/react-vite";

import { PageHeader } from "../components/page-header";
import {
  Code,
  PageDescription,
  PageTitle,
  TextLink,
} from "../primitives/typography";

const meta = {
  title: "Primitives/Page typography",
  component: PageTitle,
  tags: ["autodocs"],
} satisfies Meta<typeof PageTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PageIntroduction: Story = {
  render: () => (
    <PageHeader>
      <PageTitle>Workspace settings</PageTitle>
      <PageDescription>
        Type <Code>w</Code> + Space, then choose a destination. Read the{" "}
        <TextLink href="https://example.com">setup guide</TextLink>.
      </PageDescription>
    </PageHeader>
  ),
};
