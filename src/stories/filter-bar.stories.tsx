import type { Meta, StoryObj } from "@storybook/react-vite";

import { FilterBar } from "../components/filter-bar";
import { Alert, AlertDescription } from "../primitives/alert";
import { Button } from "../primitives/button";
import { Select } from "../primitives/select";
import { phone390 } from "./_helpers";

const meta = {
  title: "Components/FilterBar",
  component: FilterBar,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-full max-w-4xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FilterBar>;

export default meta;
type Story = StoryObj<typeof meta>;

const types = (
  <Select aria-label="Type" defaultValue="" className="w-36">
    <option value="">All types</option>
    <option value="pdf">PDF</option>
    <option value="image">Image</option>
  </Select>
);

export const Default: Story = {
  args: {
    search: { placeholder: "Search this folder" },
    trailing: "24 items",
    children: types,
  },
};

/** Search only: no filters, no count. */
export const Empty: Story = {
  args: { search: { placeholder: "Search downloads" } },
};

export const LongText: Story = {
  args: {
    search: {
      defaultValue:
        "a-deliberately-long-unbroken-search-query-that-must-scroll-inside-the-field-and-never-widen-the-bar",
    },
    trailing: "12,345,678 items across 4,096 folders",
    children: (
      <>
        {types}
        <Button variant="outline">Clear filters</Button>
      </>
    ),
  },
};

export const ErrorState: Story = {
  render: () => (
    <div className="space-y-3">
      <FilterBar search={{ placeholder: "Search this folder" }}>
        {types}
      </FilterBar>
      <Alert tone="danger">
        <AlertDescription>Search is unavailable right now.</AlertDescription>
      </Alert>
    </div>
  ),
};

export const Mobile390: Story = { ...phone390, ...Default };
