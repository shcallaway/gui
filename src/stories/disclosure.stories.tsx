import type { Meta, StoryObj } from "@storybook/react-vite";

import { PageDescription } from "../primitives/typography";
import {
  Disclosure,
  DisclosureContent,
  DisclosureTrigger,
} from "../primitives/disclosure";

const meta = {
  title: "Primitives/Disclosure",
  component: Disclosure,
  tags: ["autodocs"],
} satisfies Meta<typeof Disclosure>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Disclosure>
      <DisclosureTrigger>Advanced settings</DisclosureTrigger>
      <DisclosureContent>
        <PageDescription>
          Secondary controls stay available without competing with the primary
          workflow.
        </PageDescription>
      </DisclosureContent>
    </Disclosure>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Disclosure className="w-52">
      <DisclosureTrigger>
        LongUnbrokenDisclosureLabelThatMustStayContained
      </DisclosureTrigger>
      <DisclosureContent>
        <PageDescription>Secondary controls.</PageDescription>
      </DisclosureContent>
    </Disclosure>
  ),
};
