import type { Meta, StoryObj } from "@storybook/react-vite";
import { Calendar, LayoutGrid, List } from "lucide-react";
import { useState } from "react";

import { ToggleGroup, ToggleGroupItem } from "../primitives/toggle-group";

const meta = {
  title: "Primitives/ToggleGroup",
  component: ToggleGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof ToggleGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

function SegmentedDemo() {
  const [value, setValue] = useState("center");
  const [view, setView] = useState("list");
  return (
    <div className="flex flex-col items-start gap-4">
      <ToggleGroup
        type="single"
        aria-label="View"
        value={view}
        onValueChange={(v) => {
          if (v !== "") setView(v);
        }}
      >
        <ToggleGroupItem value="list">
          <List aria-hidden="true" />
          List
        </ToggleGroupItem>
        <ToggleGroupItem value="board">
          <LayoutGrid aria-hidden="true" />
          Board
        </ToggleGroupItem>
        <ToggleGroupItem value="timeline">
          <Calendar aria-hidden="true" />
          Timeline
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        type="single"
        aria-label="Alignment"
        value={value}
        onValueChange={(v) => {
          if (v !== "") setValue(v);
        }}
        className="w-48"
      >
        <ToggleGroupItem value="left">L</ToggleGroupItem>
        <ToggleGroupItem value="center">C</ToggleGroupItem>
        <ToggleGroupItem value="right">R</ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}

export const Segmented: Story = {
  args: { type: "single" },
  render: () => <SegmentedDemo />,
};

export const Scrollable: Story = {
  args: { type: "single" },
  render: () => (
    <div className="w-64">
      <ToggleGroup type="single" defaultValue="all" scrollable>
        {[
          "All",
          "Personal",
          "Engineering",
          "Operations",
          "Customer success",
        ].map((label) => (
          <ToggleGroupItem key={label} value={label.toLowerCase()}>
            {label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  ),
};
