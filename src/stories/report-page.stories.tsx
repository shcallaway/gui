import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  DataList,
  DataListItem,
  ListRow,
  ListRowContent,
  ListRowDescription,
  ListRowTitle,
} from "../components/list-row";
import { Stat, StatGrid, StatLabel, StatValue } from "../components/stat";
import { EmptyState } from "../compositions/empty-state";
import { PageSection } from "../compositions/page-section";
import { SectionDescription } from "../compositions/section-description";
import { SectionHeader } from "../compositions/section-header";
import { ReportPage } from "../layouts/report-page";
import { phone390, noop } from "./_helpers";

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
    onRetry: noop,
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

/** The dashboard pattern: a section with a description, a stat grid, then a list. */
export const Dashboard: Story = {
  render: () => (
    <ReportPage title="Overview" description="Your workspace at a glance.">
      <PageSection>
        <SectionHeader title="This week">
          <SectionDescription>Context saved by your agents.</SectionDescription>
        </SectionHeader>
        <StatGrid columns={3}>
          <Stat>
            <StatLabel>Memories</StatLabel>
            <StatValue>128</StatValue>
          </Stat>
          <Stat>
            <StatLabel>Agents</StatLabel>
            <StatValue>4</StatValue>
          </Stat>
          <Stat>
            <StatLabel>Searches</StatLabel>
            <StatValue>1,204</StatValue>
          </Stat>
        </StatGrid>
        <DataList>
          <DataListItem>
            <ListRow>
              <ListRowContent>
                <ListRowTitle>Deployment conventions</ListRowTitle>
                <ListRowDescription>Saved by Hermes</ListRowDescription>
              </ListRowContent>
            </ListRow>
          </DataListItem>
        </DataList>
      </PageSection>
    </ReportPage>
  ),
};
