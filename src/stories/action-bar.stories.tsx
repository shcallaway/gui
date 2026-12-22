import type { Meta, StoryObj } from "@storybook/react-vite";

import { ActionBar } from "../components/action-bar";
import { Button } from "../primitives/button";
import { phone390 } from "./_helpers";

/** A record's decision: inline from `sm` up, in the thumb zone on a phone. */
const meta = {
  title: "Components/ActionBar",
  component: ActionBar,
  args: {
    children: (
      <>
        <Button variant="outline">Deny</Button>
        <Button>Approve</Button>
      </>
    ),
  },
} satisfies Meta<typeof ActionBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Inline: Story = {};
export const Phone: Story = { ...phone390 };
