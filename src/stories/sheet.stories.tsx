import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { Button } from "../primitives/button";
import { Sheet, SheetClose } from "../primitives/sheet";
import { noop } from "./_helpers";

const meta = {
  title: "Primitives/Sheet",
  component: Sheet,
  tags: ["autodocs"],
} satisfies Meta<typeof Sheet>;

export default meta;
type Story = StoryObj<typeof meta>;

function Demo({ side }: { side?: "right" | "left" | "top" | "bottom" }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        variant="outline"
        onClick={() => {
          setOpen(true);
        }}
      >
        Open {side ?? "right"} sheet
      </Button>
      <Sheet
        open={open}
        onClose={() => {
          setOpen(false);
        }}
        side={side}
        title="Session detail"
        className="p-6"
      >
        <SheetClose />
        <h2 className="font-semibold">Session detail</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Escape or overlay click closes. Body scroll is locked while open.
        </p>
      </Sheet>
    </>
  );
}

export const Right: Story = {
  args: { open: false, onClose: noop },
  render: () => <Demo />,
};

export const Left: Story = {
  args: { open: false, onClose: noop },
  render: () => <Demo side="left" />,
};

export const Pending: Story = {
  args: { open: true, onClose: noop, dismissible: false },
  render: () => (
    <Sheet
      open
      dismissible={false}
      onClose={noop}
      title="Saving changes"
      className="p-6"
    >
      <SheetClose disabled />
      <h2 className="font-semibold">Saving changes</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Escape and backdrop dismissal are disabled until the request finishes.
      </p>
      <Button loading disabled className="mt-4">
        Saving
      </Button>
    </Sheet>
  ),
};
