import type { Meta, StoryObj } from "@storybook/react-vite";
import { Inbox } from "lucide-react";

import { Button } from "../primitives/button";
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from "../compositions/empty-state";

const meta = {
  title: "Compositions/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <EmptyState className="w-96">
      <EmptyStateIcon>
        <Inbox />
      </EmptyStateIcon>
      <EmptyStateTitle>No links yet</EmptyStateTitle>
      <EmptyStateDescription>
        Add your first link to start building this collection.
      </EmptyStateDescription>
      <EmptyStateActions>
        <Button>Add link</Button>
      </EmptyStateActions>
    </EmptyState>
  ),
};

export const LongContent: Story = {
  render: () => (
    <EmptyState className="w-52">
      LongUnbrokenEmptyStateMessageThatMustStayInsideTheContainer
    </EmptyState>
  ),
};

/** `title`, `description`, `icon` and `actions` replace composing the parts. */
export const Shorthand: Story = {
  render: () => (
    <EmptyState
      icon={<Inbox />}
      title="No memories yet"
      description="Saved memories show up here."
      actions={<Button size="sm">New memory</Button>}
      className="max-w-md"
    />
  ),
};
