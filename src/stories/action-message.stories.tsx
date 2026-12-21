import type { Meta, StoryObj } from "@storybook/react-vite";

import { ActionMessage } from "../components/action-message";
import { isUserCancel, useAction } from "../lib/action";
import { Button } from "../primitives/button";

/**
 * The result of an action, under the control that ran it. `error` for a real
 * failure, `notice` for a neutral outcome. `useAction` and `isUserCancel` keep
 * a dismissed passkey or permission prompt silent: it is not an error.
 */
const meta = {
  title: "Components/ActionMessage",
  component: ActionMessage,
  args: { tone: "error", children: "The gateway did not answer. Try again." },
} satisfies Meta<typeof ActionMessage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ErrorMessage: Story = {};
export const Notice: Story = {
  args: { tone: "notice", children: "3 approved, 1 already expired" },
};

function CancelDemo() {
  const cancelled = useAction(() =>
    Promise.reject(
      new DOMException("The prompt was dismissed", "NotAllowedError"),
    ),
  );
  const failed = useAction(() => {
    return Promise.reject(new Error("The gateway did not answer. Try again."));
  });
  return (
    <div className="grid max-w-md gap-3">
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => void cancelled.run()}>
          Dismiss prompt
        </Button>
        <Button onClick={() => void failed.run()}>Fail</Button>
      </div>
      <ActionMessage tone="error">
        {cancelled.error ?? failed.error}
      </ActionMessage>
      <p className="text-xs text-muted-foreground">
        isUserCancel(NotAllowedError) ={" "}
        {String(isUserCancel(new DOMException("x", "NotAllowedError")))}
      </p>
    </div>
  );
}

/** Dismissing the prompt shows nothing; a real failure shows the error. */
export const CancelIsSilent: Story = { render: () => <CancelDemo /> };
