import type { Meta, StoryObj } from "@storybook/react-vite";

import { Alert, AlertDescription } from "../primitives/alert";
import { Button } from "../primitives/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "../primitives/dialog";
import { Input } from "../primitives/input";
import { Label } from "../primitives/label";
import { phone390 } from "./_helpers";

const meta = {
  title: "Primitives/Dialog",
  component: Dialog,
  tags: ["autodocs"],
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Rename file</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename file</DialogTitle>
          <DialogDescription>
            Give this file a new name. Escape or the overlay closes it.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-1.5">
          <Label htmlFor="name">Name</Label>
          <Input id="name" defaultValue="report.pdf" />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Save</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const Pending: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent dismissible={false}>
        <DialogHeader>
          <DialogTitle>Deleting link</DialogTitle>
          <DialogDescription>
            Automatic dismissal and the built-in close button are disabled while
            the request is pending.
          </DialogDescription>
        </DialogHeader>
        <Button loading disabled>
          Deleting link
        </Button>
      </DialogContent>
    </Dialog>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent className="max-w-xs">
        <DialogHeader>
          <DialogTitle>
            LongUnbrokenDialogTitleThatMustStayInsideTheViewport
          </DialogTitle>
          <DialogDescription>
            LongUnbrokenDialogDescriptionThatMustWrapInsideTheDialogContent
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  ),
};

const longTitle =
  "LongUnbrokenDialogTitleThatMustStayInsideTheViewportAtAnyWidth";

/** `title`, `description` and `footer` render the whole dialog. */
export const Titled: Story = {
  render: () => (
    <Dialog
      defaultOpen
      title="Delete file"
      description="This can't be undone."
      footer={
        <>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="outline">Delete</Button>
          </DialogClose>
        </>
      }
    >
      <p className="text-ui text-muted-foreground">
        report.pdf will be permanently removed.
      </p>
    </Dialog>
  ),
};

export const Empty: Story = {
  render: () => <Dialog defaultOpen title="Nothing to show yet" />,
};

export const LongText: Story = {
  render: () => (
    <Dialog
      defaultOpen
      size="sm"
      title={longTitle}
      description="LongUnbrokenDialogDescriptionThatMustWrapInsideTheDialogContentAtAnyWidth"
      footer={<Button>Close</Button>}
    />
  ),
};

export const ErrorState: Story = {
  render: () => (
    <Dialog
      defaultOpen
      title="Could not save"
      description="The server rejected the change."
      footer={
        <>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button>Try again</Button>
        </>
      }
    >
      <Alert tone="danger">
        <AlertDescription>name: must be at most 64 characters</AlertDescription>
      </Alert>
    </Dialog>
  ),
};

export const Mobile390: Story = { ...phone390, ...Titled };

export const Sizes: Story = {
  render: () => (
    <Dialog defaultOpen size="lg" title="Large dialog" description="size=lg" />
  ),
};

/** The scrim on its own. */
export const OverlayOnly: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogPortal>
        <DialogOverlay />
      </DialogPortal>
    </Dialog>
  ),
};
