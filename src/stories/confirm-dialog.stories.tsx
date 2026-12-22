import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { ConfirmDialog } from "../components/confirm-dialog";
import { Button } from "../primitives/button";
import { phone390, noop } from "./_helpers";

const meta = {
  title: "Components/ConfirmDialog",
  component: ConfirmDialog,
  tags: ["autodocs"],
  args: { open: true, onOpenChange: noop, onConfirm: noop },
} satisfies Meta<typeof ConfirmDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Archive project?",
    description: "You can restore it from the archive later.",
    confirmLabel: "Archive",
  },
};

export const Empty: Story = { args: { title: "Discard changes?" } };

export const LongText: Story = {
  args: {
    title:
      "LongUnbrokenConfirmationTitleThatMustStayInsideTheViewportAtAnyWidth",
    description:
      "LongUnbrokenConfirmationDescriptionThatMustWrapInsideTheDialogAtAnyWidth",
  },
};

export const ErrorState: Story = {
  args: {
    title: "Delete 14 files?",
    description: "This can't be undone.",
    confirmLabel: "Delete",
    destructive: true,
  },
};

export const Mobile390: Story = { ...phone390, ...Default };

function ControlledDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        variant="outline"
        onClick={() => {
          setOpen(true);
        }}
      >
        Open
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Discard changes?"
        onConfirm={() => {
          setOpen(false);
        }}
      />
    </>
  );
}

export const Controlled: Story = {
  args: { title: "Discard changes?", open: false },
  render: () => <ControlledDemo />,
};
