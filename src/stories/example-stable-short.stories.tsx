import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { AppFrame } from "../layouts/app-frame";
import { AppPage } from "../layouts/app-page";
import { Button } from "../primitives/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../primitives/dialog";

function StablePage({ long }: { long?: boolean }) {
  const [status, setStatus] = useState<"ready" | "loading" | "error">("ready");
  const [grown, setGrown] = useState(false);
  return (
    <AppFrame
      brand="Example"
      currentPath="/activity"
      nav={[{ label: "Activity", to: "/activity" }]}
    >
      <AppPage
        title="Activity"
        breadcrumbs={[{ label: "Example", href: "/" }, { label: "Activity" }]}
        status={status}
        actions={
          <>
            <Button
              onClick={() =>
                setStatus(
                  status === "ready"
                    ? "loading"
                    : status === "loading"
                      ? "error"
                      : "ready",
                )
              }
            >
              Change state
            </Button>
            <Button onClick={() => setGrown(!grown)}>Toggle rows</Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button>About</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogTitle>Activity</DialogTitle>
                <DialogDescription>Recent changes.</DialogDescription>
              </DialogContent>
            </Dialog>
          </>
        }
      >
        {Array.from({ length: long || grown ? 60 : 2 }, (_, index) => (
          <p key={`entry-${index + 1}`}>Activity entry {index + 1}</p>
        ))}
      </AppPage>
    </AppFrame>
  );
}

const meta = {
  title: "Examples/Stable short",
  component: StablePage,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof StablePage>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export { StablePage };
