import type { Meta, StoryObj } from "@storybook/react-vite";

import { ResourceList } from "../components/resource-list";
import { noop } from "./_helpers";

/**
 * The one list for a page of things (Polaris ResourceList). Data in, layout
 * out: title, description, status, timestamp, one primary action and an
 * overflow menu whose destructive items confirm first (Primer).
 */
const meta = {
  title: "Components/ResourceList",
  component: ResourceList,
  tags: ["autodocs"],
  args: {
    items: [
      {
        id: "a",
        title: "Calendar",
        description: "Reads and writes events on your calendar.",
        status: "ok",
        timestamps: [{ at: "2026-12-01T18:30:00Z" }],
        action: { label: "Open", href: "#calendar" },
        menu: [
          {
            label: "Remove",
            onSelect: noop,
            confirm: {
              title: "Remove Calendar?",
              description: "Its access is revoked right away.",
              confirmLabel: "Remove",
            },
          },
        ],
      },
      {
        id: "b",
        title: "Mail",
        description: "Needs a new sign-in before it works again.",
        status: "attention",
        timestamps: [{ at: "2026-11-28T09:05:00Z" }],
        action: { label: "Reconnect", onClick: noop },
      },
      {
        id: "c",
        title: "A very long resource name that has to wrap cleanly on a phone",
        status: "off",
        href: "#long",
      },
    ],
  },
} satisfies Meta<typeof ResourceList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** One trailing control per row: a labelled Switch, the same on every row. */
export const WithToggle: Story = {
  args: {
    items: [
      {
        id: "a",
        title: "read_note",
        description: "Reads a note.",
        toggle: { label: "Always ask", checked: true, onChange: noop },
      },
      {
        id: "b",
        title: "write_note",
        description: "Writes a note.",
        toggle: { label: "Always ask", checked: false, onChange: noop },
      },
    ],
  },
};

/** The tone is fixed; the label is the app's own word for it. */
export const DomainStatusWords: Story = {
  args: {
    items: [
      {
        id: "a",
        title: "obsidian:vault_write_note",
        status: { tone: "ok", label: "Done" },
        timestamps: [{ at: "2026-12-01T18:30:00Z" }],
      },
      {
        id: "b",
        title: "gmail:send",
        status: { tone: "off", label: "Denied" },
        timestamps: [{ at: "2026-12-01T18:31:00Z" }],
      },
    ],
  },
};
