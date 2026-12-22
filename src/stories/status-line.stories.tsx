import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatusLine } from "../components/status-line";

/**
 * One line for a persistent state: a mode, a connection, a running window.
 * Not an Alert: an Alert is for something that needs attention now.
 */
const meta = {
  title: "Components/StatusLine",
  component: StatusLine,
  args: { status: "off", children: "Manual: every gated call waits for you" },
} satisfies Meta<typeof StatusLine>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Normal: Story = {};

/** A deliberate temporary mode with the one action that ends it, on the same line. */
export const TemporaryMode: Story = {
  args: {
    status: "pending",
    children: "Auto-approve on · 42:10 left",
    actions: [{ label: "Turn off" }],
  },
};

/** Only when the state needs attention does it use `attention`. */
export const NeedsAttention: Story = {
  args: {
    status: "attention",
    children: "Approvals are off until you add a passkey",
  },
};
