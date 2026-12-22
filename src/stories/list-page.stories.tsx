import type { Meta, StoryObj } from "@storybook/react-vite";

import { ListPage } from "../layouts/list-page";
import { Button } from "../primitives/button";
import { noop } from "./_helpers";

/** Title, one primary action, tabs, search and filters in one spot, the list, the pager. */
const meta = {
  title: "Layouts/ListPage",
  component: ListPage,
  args: {
    title: "Servers",
    description: "Everything connected to your gateway.",
    action: <Button>Connect server</Button>,
    items: [
      {
        id: "a",
        title: "Calendar",
        description: "Events and invites.",
        status: "ok",
        timestamps: [{ at: "2026-12-01T18:30:00Z" }],
        action: { label: "Open", href: "#calendar" },
      },
      {
        id: "b",
        title: "Mail",
        description: "Inbox and drafts.",
        status: "failing",
        timestamps: [{ at: "2026-11-28T09:05:00Z" }],
        menu: [
          {
            label: "Remove",
            onSelect: noop,
            confirm: { title: "Remove Mail?", confirmLabel: "Remove" },
          },
        ],
      },
    ],
    search: { value: "", onChange: noop, placeholder: "Search servers" },
    filters: [
      {
        label: "Status",
        value: "all",
        onChange: noop,
        options: [
          { value: "all", label: "All statuses" },
          { value: "ok", label: "Healthy" },
        ],
      },
    ],
    tabs: {
      items: [
        { value: "all", label: "All" },
        { value: "mine", label: "Mine" },
      ],
      value: "all",
      onValueChange: noop,
    },
    count: "2 servers",
  },
} satisfies Meta<typeof ListPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Loading: Story = { args: { status: "loading" } };
export const Empty: Story = {
  args: {
    status: "empty",
    items: [],
    empty: { title: "No servers yet", description: "Connect your first one." },
  },
};
export const NoResults: Story = {
  args: { status: "no-results", items: [], onClearFilters: noop },
};
