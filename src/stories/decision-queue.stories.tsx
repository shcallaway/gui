import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatusBadge } from "../components/status-badge";
import { StatusLine } from "../components/status-line";
import { DecisionQueue, type QueueItem } from "../compositions/decision-queue";
import { EmptyState } from "../compositions/empty-state";
import { Badge } from "../primitives/badge";
import { phone390 } from "./_helpers";

const decisions = [
  { id: "deny", label: "Deny" },
  { id: "approve", label: "Approve", primary: true },
];

const wait = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

/**
 * Anything that waits for a person's yes or no. Per-item decisions on every
 * row; selection and bulk only at two or more; the queue's mode on one line.
 */
const meta = {
  title: "Compositions/DecisionQueue",
  component: DecisionQueue,
  args: {
    label: "Waiting for you",
    decisions,
    items: sampleItems(),
    status: (
      <StatusLine status="off">
        Manual: every gated call waits for you
      </StatusLine>
    ),
    onDecide: async (decision, ids) => {
      await wait(400);
      return `${ids.length} ${decision === "approve" ? "approved" : "denied"}`;
    },
  },
} satisfies Meta<typeof DecisionQueue>;
export default meta;
type Story = StoryObj<typeof meta>;

function sampleItems(): QueueItem[] {
  return [
    {
      id: "r1",
      title: "send_message",
      badges: <StatusBadge status="pending" />,
      meta: "Mail · assistant · expires in 9 min",
      href: "#r1",
    },
    {
      id: "r2",
      title: "Weekly cleanup",
      badges: <Badge>Batch</Badge>,
      meta: "4 items · assistant · expires in 52 min",
      href: "#r2",
    },
    {
      id: "r3",
      title: "create_event",
      meta: "Calendar · assistant · expires in 1 h",
      href: "#r3",
    },
  ];
}

const items = sampleItems();

export const Several: Story = {};

/** One item: no checkboxes, no select-all, no bulk bar. */
export const OneItem: Story = { args: { items: items.slice(0, 1) } };

/** The primary decision is unavailable for one item; the reason sits beside it. */
export const Blocked: Story = {
  args: {
    items: items.map((item, index) =>
      index === 0
        ? { ...item, blockedReason: "Needs a passkey · add one in Passkeys" }
        : item,
    ),
  },
};

export const Empty: Story = {
  args: { items: [], empty: <EmptyState title="Nothing waiting for you" /> },
};

export const Phone: Story = { ...phone390 };
