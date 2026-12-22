import type { Meta, StoryObj } from "@storybook/react-vite";

import { Facts } from "../components/facts";
import { Alert, AlertDescription } from "../primitives/alert";
import { StatusBadge } from "../components/status-badge";
import { phone390 } from "./_helpers";

const meta = {
  title: "Components/Facts",
  component: Facts,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-full max-w-xs">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Facts>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  { label: "Status", value: <StatusBadge status="ok" /> },
  { label: "Requested by", value: "Hermes" },
  { label: "Created", value: "Nov 22, 2026, 9:14 AM" },
  { label: "Expires", value: "In 3 hours" },
];

export const Default: Story = { args: { items } };

export const Empty: Story = { args: { items: [] } };

export const LongText: Story = {
  args: {
    items: [
      ...items,
      {
        label: "Resource",
        value:
          "https://example.com/a/path/that/keeps-going-and-never-has-a-place-to-break",
      },
    ],
  },
};

export const ErrorState: Story = {
  args: { items: [] },
  render: () => (
    <div className="space-y-3">
      <Alert tone="danger">
        <AlertDescription>Properties did not load.</AlertDescription>
      </Alert>
      <Facts items={items.map(({ label }) => ({ label, value: "—" }))} />
    </div>
  ),
};

export const Mobile390: Story = { ...phone390, ...Default };
