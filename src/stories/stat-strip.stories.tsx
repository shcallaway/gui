import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatStrip } from "../components/stat-strip";
import { Alert, AlertDescription } from "../primitives/alert";
import { phone390 } from "./_helpers";

const meta = {
  title: "Components/StatStrip",
  component: StatStrip,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-full max-w-5xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StatStrip>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  { label: "Sessions", value: "1,284", detail: "+12% on the 30 days before" },
  { label: "Cost", value: "$412.60", detail: "$0.32 per session" },
  { label: "Needs attention", value: "7", detail: "3 older than a day" },
  { label: "Median duration", value: "14m", detail: "p90 1h 12m" },
];

export const Default: Story = { args: { items } };

export const TwoItems: Story = { args: { items: items.slice(0, 2) } };

/** No data yet: dashes, never a fake zero. */
export const Empty: Story = {
  args: { items: items.map(({ label }) => ({ label, value: "—" })) },
};

export const LongText: Story = {
  args: {
    items: [
      {
        label: "A deliberately long label that has to wrap inside its card",
        value: "$1,234,567,890.12",
        detail:
          "a-detail-with-a-very-long-unbroken-token-that-must-break-somewhere",
      },
      ...items.slice(1),
    ],
  },
};

export const ErrorState: Story = {
  args: { items: [] },
  render: () => (
    <div className="space-y-3">
      <Alert tone="danger">
        <AlertDescription>Usage numbers did not load.</AlertDescription>
      </Alert>
      <StatStrip items={items.map(({ label }) => ({ label, value: "—" }))} />
    </div>
  ),
};

export const Mobile390: Story = { ...phone390, ...Default };
