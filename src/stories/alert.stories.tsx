import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../primitives/button";
import {
  Alert,
  AlertActions,
  AlertDescription,
  AlertTitle,
} from "../primitives/alert";

const meta = {
  title: "Primitives/Alert",
  component: Alert,
  tags: ["autodocs"],
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Alert className="max-w-md">
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>
        You can add components to your app using the CLI.
      </AlertDescription>
    </Alert>
  ),
};

export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive" className="max-w-md">
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>
        Your session has expired. Sign in again.
      </AlertDescription>
    </Alert>
  ),
};

export const Warning: Story = {
  render: () => (
    <Alert variant="warning" className="max-w-md">
      <AlertTitle>Copy this now — it won't be shown again</AlertTitle>
      <AlertDescription>
        <code className="font-mono text-xs">warp_abc123…</code>
      </AlertDescription>
    </Alert>
  ),
};

export const StaticGuidance: Story = {
  render: () => (
    <Alert variant="info" announce={false} className="max-w-md">
      <AlertTitle>Before you begin</AlertTitle>
      <AlertDescription>
        This panel is always present, so it is not exposed as a live status.
      </AlertDescription>
    </Alert>
  ),
};

export const WithActions: Story = {
  render: () => (
    <Alert tone="warning" className="max-w-md">
      <AlertTitle>Update available</AlertTitle>
      <AlertDescription>Reload to get the latest version.</AlertDescription>
      <AlertActions>
        <Button size="sm">Reload</Button>
        <Button size="sm" variant="ghost">
          Later
        </Button>
      </AlertActions>
    </Alert>
  ),
};

/** The shared tone vocabulary; `variant` still works. */
export const Tones: Story = {
  render: () => (
    <div className="flex max-w-md flex-col gap-2">
      {(["neutral", "info", "success", "warning", "danger"] as const).map(
        (tone) => (
          <Alert key={tone} tone={tone}>
            <AlertDescription>{tone}</AlertDescription>
          </Alert>
        ),
      )}
    </div>
  ),
};
