import type { Meta, StoryObj } from "@storybook/react-vite";
import { CircleAlert, CircleCheck } from "lucide-react";

import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastTitle,
  ToastViewport,
} from "../primitives/toast";
import { phone390 } from "./_helpers";

const meta = {
  title: "Primitives/Toast",
  component: Toast,
  tags: ["autodocs"],
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Static stack — `ToastViewport` positions it bottom-right in an app. */
export const Stack: Story = {
  render: () => (
    <div className="flex w-[22rem] flex-col gap-2">
      <Toast>
        <ToastTitle>Issue moved to In Progress</ToastTitle>
        <ToastDescription>ENG-482 · Fix flaky deploy check</ToastDescription>
        <ToastAction>Undo</ToastAction>
        <ToastClose />
      </Toast>
      <Toast className="flex gap-2.5">
        <CircleCheck
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 text-success"
        />
        <div className="min-w-0">
          <ToastTitle>Deployed to production</ToastTitle>
          <ToastDescription>v2.14.0 is live in 3 regions.</ToastDescription>
        </div>
        <ToastClose />
      </Toast>
      <Toast className="flex gap-2.5">
        <CircleAlert
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 text-destructive"
        />
        <div className="min-w-0">
          <ToastTitle>Couldn’t save changes</ToastTitle>
          <ToastDescription>
            Check your connection and try again.
          </ToastDescription>
          <ToastAction>Retry</ToastAction>
        </div>
      </Toast>
    </div>
  ),
};

export const InViewport: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="h-72">
      <ToastViewport>
        <Toast
          // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- Toast renders a div; role carries the live-region semantics
          role="status"
        >
          <ToastTitle>Link copied</ToastTitle>
          <ToastClose />
        </Toast>
      </ToastViewport>
    </div>
  ),
};

export const Empty: Story = {
  render: () => (
    <Toast className="w-[22rem]">
      <ToastTitle>Saved</ToastTitle>
    </Toast>
  ),
};

export const LongText: Story = {
  render: () => (
    <Toast className="w-[22rem]">
      <ToastTitle>
        LongUnbrokenToastTitleThatMustWrapInsideTheToastAtAnyWidth
      </ToastTitle>
      <ToastDescription>
        LongUnbrokenToastDescriptionThatMustWrapInsideTheToastAtAnyWidthToo
      </ToastDescription>
      <ToastClose />
    </Toast>
  ),
};

export const ErrorState: Story = {
  render: () => (
    <Toast tone="danger" className="w-[22rem]">
      <ToastTitle>Couldn’t save changes</ToastTitle>
      <ToastDescription>Check your connection and try again.</ToastDescription>
      <ToastAction>Retry</ToastAction>
    </Toast>
  ),
};

export const Mobile390: Story = {
  ...phone390,
  render: () => (
    <Toast>
      <ToastTitle>Issue moved to In Progress</ToastTitle>
      <ToastDescription>ENG-482 · Fix flaky deploy check</ToastDescription>
      <ToastAction>Undo</ToastAction>
      <ToastClose />
    </Toast>
  ),
};

/** `tone` is opt-in; with none set a toast looks as it always did. */
export const Tones: Story = {
  render: () => (
    <div className="flex w-[22rem] flex-col gap-2">
      {(["neutral", "info", "success", "warning", "danger"] as const).map(
        (tone) => (
          <Toast key={tone} tone={tone}>
            <ToastTitle>{tone}</ToastTitle>
          </Toast>
        ),
      )}
    </div>
  ),
};

/** The compact status result. Fixed to the bottom. */
export const Pill: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="h-40">
      <Toast variant="pill" dimPrefix="w/docs · ">
        similar slug
      </Toast>
    </div>
  ),
};

export const PillPending: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="h-40">
      <Toast variant="pill" dimPrefix="w/docs · " pulse>
        re-rolling…
      </Toast>
    </div>
  ),
};

export const PillTone: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="h-40">
      <Toast variant="pill" tone="success">
        copied
      </Toast>
    </div>
  ),
};
