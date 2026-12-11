import type { Meta, StoryObj } from "@storybook/react-vite";

import { EmptyState } from "../compositions/empty-state";
import { PageSection } from "../compositions/page-section";
import { SectionHeader } from "../compositions/section-header";
import { ReportPage } from "../layouts/report-page";
import { phone390 } from "./_helpers";

/**
 * The report template: header, the window, the stat strip, then sections of
 * ranked tables and paged lists.
 */
const meta = {
  title: "Layouts/ReportPage",
  component: ReportPage,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ReportPage>;

export default meta;
type Story = StoryObj<typeof meta>;

const stats = [
  { label: "Sessions", value: "1,284", detail: "+12% on the 30 days before" },
  { label: "Cost", value: "$412.60", detail: "$0.32 per session" },
  { label: "Needs attention", value: "7" },
  { label: "Median duration", value: "14m" },
];

const section = (
  <PageSection>
    <SectionHeader title="Cost by repository" />
    <EmptyState
      title="Sections go here"
      description="A ranked table or a paged list."
    />
  </PageSection>
);

const common = {
  breadcrumbs: [{ label: "Busytown", href: "#busytown" }, { label: "Usage" }],
  title: "Usage",
  window: "Last 30 days · updated 2 minutes ago",
};

export const Default: Story = {
  args: { ...common, stats, children: section },
};

/** No data in the window: dashes instead of zeros. */
export const Empty: Story = {
  args: {
    ...common,
    stats: stats.map(({ label }) => ({ label, value: "—" })),
    children: <EmptyState title="No sessions in this window" />,
  },
};

export const Loading: Story = { args: { ...common, status: "loading" } };

export const ErrorState: Story = {
  args: {
    ...common,
    status: "error",
    error: "The usage service did not answer.",
    onRetry: () => {},
  },
};

export const LongText: Story = {
  args: {
    ...common,
    title:
      "a-deliberately-long-unbroken-report-title-that-must-wrap-inside-the-column",
    window:
      "A long window description that keeps going well past one line, with a-token-that-has-no-spaces-at-all-and-must-break",
    stats: [
      {
        label: "A deliberately long label that has to wrap inside its card",
        value: "$1,234,567,890.12",
        detail:
          "a-detail-with-a-very-long-unbroken-token-that-must-break-somewhere",
      },
      ...stats.slice(1),
    ],
    children: section,
  },
};

export const Mobile390: Story = { ...phone390, ...Default };
