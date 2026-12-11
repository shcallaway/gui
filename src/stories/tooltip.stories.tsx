import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bell, Search, Settings } from "lucide-react";

import { Button } from "../primitives/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../primitives/tooltip";

const meta = {
  title: "Primitives/Tooltip",
  component: TooltipContent,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof TooltipContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="p-10">
      <Tooltip defaultOpen>
        <TooltipTrigger asChild>
          <Button variant="outline" size="sm">
            <Search aria-hidden="true" />
            Search
          </Button>
        </TooltipTrigger>
        <TooltipContent shortcut={["⌘", "K"]}>Search everything</TooltipContent>
      </Tooltip>
    </div>
  ),
};

/** Share one provider so moving between triggers skips the open delay. */
export const IconToolbar: Story = {
  render: () => (
    <TooltipProvider>
      <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-1">
        {[
          { icon: <Search />, label: "Search", keys: ["/"] },
          { icon: <Bell />, label: "Inbox", keys: ["G", "I"] },
          { icon: <Settings />, label: "Settings", keys: ["⌘", ","] },
        ].map((b) => (
          <Tooltip key={b.label}>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={b.label}>
                {b.icon}
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom" shortcut={b.keys}>
              {b.label}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  ),
};
