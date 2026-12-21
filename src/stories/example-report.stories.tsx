import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  AppAccountMenu,
  AppFrame,
  AppHeaderBrand,
  Badge,
  DataList,
  DataListItem,
  ListRow,
  ListRowActions,
  ListRowContent,
  ListRowMeta,
  ListRowTitle,
  PageSection,
  Pagination,
  ReportPage,
  SectionHeader,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  ToggleGroup,
  ToggleGroupItem,
} from "../index";
import type { PageStatus } from "../index";
import { phone390 } from "./_helpers";

/**
 * Reference screen: a sample usage report. A report page: the window, a
 * stat strip, a ranked table and a paged list of sessions. Replaces
 * hand-built stat cards and unpaged lists. Composed only from gui templates
 * and components.
 */
const meta = {
  title: "Examples/Usage report",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const repos = [
  {
    name: "example-studio/workbench",
    sessions: 380,
    cost: "$122.00",
    share: "47%",
  },
  {
    name: "example-studio/components",
    sessions: 160,
    cost: "$58.00",
    share: "23%",
  },
  {
    name: "example-studio/assistant",
    sessions: 94,
    cost: "$38.00",
    share: "15%",
  },
  { name: "example-studio/files", sessions: 60, cost: "$22.00", share: "9%" },
  {
    name: "example-studio/activity",
    sessions: 55,
    cost: "$16.00",
    share: "6%",
  },
];

type SessionStatus = "Needs attention" | "Running" | "Done" | "Failed";

const tones = {
  "Needs attention": "warning",
  Running: "info",
  Done: "success",
  Failed: "danger",
} as const;

const sessions: {
  title: string;
  repo: string;
  status: SessionStatus;
  duration: string;
  cost: string;
}[] = [
  {
    title: "Align the home page columns",
    repo: "example-studio/workbench",
    status: "Needs attention",
    duration: "42m",
    cost: "$2.15",
  },
  {
    title: "Add EntityListPage and Pagination",
    repo: "example-studio/components",
    status: "Running",
    duration: "18m",
    cost: "$1.14",
  },
  {
    title: "Migrate setup pages to the html renderer",
    repo: "example-studio/assistant",
    status: "Done",
    duration: "1h 4m",
    cost: "$3.80",
  },
  {
    title: "Refresh the sample data",
    repo: "example-studio/files",
    status: "Done",
    duration: "9m",
    cost: "$0.42",
  },
  {
    title: "Backfill session costs for October",
    repo: "example-studio/activity",
    status: "Failed",
    duration: "27m",
    cost: "$1.31",
  },
  {
    title: "Upload resumes after a dropped connection",
    repo: "example-studio/files",
    status: "Done",
    duration: "36m",
    cost: "$2.87",
  },
];

const nav = [
  { label: "Overview", href: "#overview" },
  { label: "Sessions", href: "#sessions" },
  { label: "Usage", href: "#usage", active: true },
  { label: "Tasks", href: "#tasks", badge: 7 },
];

function Report({
  status = "ready",
  rows = repos,
  list = sessions,
}: {
  status?: PageStatus;
  rows?: typeof repos;
  list?: typeof sessions;
}) {
  const [days, setDays] = useState("30");
  const [page, setPage] = useState(1);
  return (
    <AppFrame
      brand={<AppHeaderBrand>Session Tracker</AppHeaderBrand>}
      nav={nav}
      account={
        <AppAccountMenu label="jordan@example.com" onSignOut={() => {}} />
      }
    >
      <ReportPage
        breadcrumbs={[
          { label: "Session Tracker", href: "#overview" },
          { label: "Usage" },
        ]}
        title="Usage"
        window={
          <>
            <ToggleGroup
              type="single"
              aria-label="Window"
              value={days}
              onValueChange={(value) => value && setDays(value)}
            >
              <ToggleGroupItem value="7">7 days</ToggleGroupItem>
              <ToggleGroupItem value="30">30 days</ToggleGroupItem>
              <ToggleGroupItem value="90">90 days</ToggleGroupItem>
            </ToggleGroup>
            <span>Updated 2 minutes ago</span>
          </>
        }
        stats={[
          {
            label: "Sessions",
            value: "749",
            detail: "+12% on the 30 days before",
          },
          { label: "Cost", value: "$256.00", detail: "$0.34 per session" },
          {
            label: "Needs attention",
            value: "7",
            detail: "3 older than a day",
          },
          { label: "Median duration", value: "14m", detail: "p90 1h 12m" },
        ]}
        status={status}
        error="The usage service didn't answer."
        onRetry={() => {}}
      >
        <PageSection>
          <SectionHeader title="Cost by repository" />
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Repository</TableHead>
                <TableHead numeric>Sessions</TableHead>
                <TableHead numeric>Cost</TableHead>
                <TableHead numeric className="hidden sm:table-cell">
                  Share
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.name}>
                  <TableCell className="max-w-0 truncate font-medium">
                    {row.name}
                  </TableCell>
                  <TableCell numeric>{row.sessions}</TableCell>
                  <TableCell numeric>{row.cost}</TableCell>
                  <TableCell
                    numeric
                    className="hidden text-muted-foreground sm:table-cell"
                  >
                    {row.share}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </PageSection>
        <PageSection>
          <SectionHeader title="Recent sessions" />
          <DataList>
            {list.map((session) => (
              <DataListItem key={session.title}>
                <ListRow interactive={false}>
                  <ListRowContent>
                    <ListRowTitle>
                      <span className="font-medium">{session.title}</span>
                    </ListRowTitle>
                    <ListRowMeta>
                      <span>{session.repo}</span>
                      <span>{session.duration}</span>
                      <span>{session.cost}</span>
                    </ListRowMeta>
                  </ListRowContent>
                  <ListRowActions>
                    <Badge tone={tones[session.status]}>{session.status}</Badge>
                  </ListRowActions>
                </ListRow>
              </DataListItem>
            ))}
          </DataList>
          <Pagination
            page={page}
            pageCount={214}
            total={749}
            pageSize={6}
            onPageChange={setPage}
          />
        </PageSection>
      </ReportPage>
    </AppFrame>
  );
}

export const Default: Story = { render: () => <Report /> };

export const Phone390: Story = { ...phone390, render: () => <Report /> };

export const Loading: Story = { render: () => <Report status="loading" /> };

export const ErrorState: Story = { render: () => <Report status="error" /> };

export const LongText: Story = {
  render: () => (
    <Report
      rows={[
        {
          name: "an-organisation-with-a-very-long-name/a-repository-with-a-deliberately-long-unbroken-name",
          sessions: 380,
          cost: "$122.00",
          share: "47%",
        },
        ...repos.slice(1, 3),
      ]}
      list={[
        {
          title:
            "A session title that runs well past one line, with a-token-that-has-no-spaces-at-all-and-must-break-somewhere",
          repo: "an-organisation-with-a-very-long-name/a-repository-with-a-long-name",
          status: "Needs attention",
          duration: "42m",
          cost: "$2.15",
        },
        ...sessions.slice(1, 3),
      ]}
    />
  ),
};
