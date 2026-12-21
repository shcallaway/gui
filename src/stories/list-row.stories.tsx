import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  DataList,
  DataListItem,
  ListRow,
  ListRowActions,
  ListRowContent,
  ListRowMeta,
  ListRowTitle,
  ListRowTrailing,
} from "../components/list-row";
import { Badge } from "../primitives/badge";
import { Button } from "../primitives/button";
import { SectionLabel } from "../primitives/section-label";
import { StatusDot } from "../primitives/status-dot";

const meta = {
  title: "Components/ListRow",
  component: ListRow,
  tags: ["autodocs"],
} satisfies Meta<typeof ListRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const List: Story = {
  render: () => (
    <div className="w-[560px] space-y-3 px-4">
      <SectionLabel count={2}>Links</SectionLabel>
      <ul className="grid gap-1">
        {[
          { slug: "gh", url: "https://github.com", meta: "12 hits · 2h ago" },
          {
            slug: "gmail",
            url: "https://mail.google.com",
            meta: "3 hits · 1d ago",
          },
        ].map((l) => (
          <li key={l.slug}>
            <ListRow className="-mx-4">
              <ListRowContent>
                <ListRowTitle>
                  <span className="font-mono text-ui font-medium">
                    w/{l.slug}
                  </span>
                </ListRowTitle>
                <ListRowMeta>
                  <span className="truncate">{l.url}</span>
                  <span>{l.meta}</span>
                </ListRowMeta>
              </ListRowContent>
              <ListRowActions>
                <Button variant="ghost" size="sm">
                  Edit
                </Button>
                <Button variant="ghost-destructive" size="sm">
                  Delete
                </Button>
              </ListRowActions>
            </ListRow>
          </li>
        ))}
      </ul>
    </div>
  ),
};

export const LongContent: Story = {
  render: () => (
    <div className="w-72 border border-border px-4">
      <ListRow className="-mx-4">
        <ListRowContent>
          <ListRowTitle>
            <span className="font-mono text-sm font-medium">
              w/this-is-a-valid-but-deliberately-very-long-unbroken-link-slug
            </span>
          </ListRowTitle>
          <ListRowMeta>
            https://example.com/a-very-long-unbroken-destination-segment-that-must-wrap
          </ListRowMeta>
        </ListRowContent>
        <ListRowActions>
          <Button variant="ghost">Edit</Button>
        </ListRowActions>
      </ListRow>
    </div>
  ),
};

const issues = [
  {
    id: "GUI-142",
    title: "Tabs selected state in dark",
    tone: "info",
    label: "In progress",
    updated: "2m",
  },
  {
    id: "GUI-139",
    title: "Dense table rows",
    tone: "success",
    label: "Done",
    updated: "1h",
  },
  {
    id: "GUI-131",
    title: "Sidebar active indicator",
    tone: "warning",
    label: "In review",
    updated: "3h",
  },
  {
    id: "GUI-127",
    title: "Command palette pattern",
    tone: "neutral",
    label: "Backlog",
    updated: "2d",
  },
] as const;

export const DenseDataList: Story = {
  render: () => (
    <div className="w-[600px] space-y-2">
      <SectionLabel count={issues.length}>Issues</SectionLabel>
      <DataList divided>
        {issues.map((i) => (
          <DataListItem key={i.id}>
            <ListRow className="sm:grid-cols-[auto_minmax(0,1fr)_auto]">
              <span className="w-16 text-xs text-muted-foreground tabular-nums">
                {i.id}
              </span>
              <ListRowContent className="flex items-center gap-2">
                <StatusDot tone={i.tone} />
                <span className="truncate font-medium">{i.title}</span>
              </ListRowContent>
              <ListRowActions className="gap-3">
                <Badge variant="neutral">{i.label}</Badge>
                <span className="w-6 text-right text-xs text-muted-foreground tabular-nums">
                  {i.updated}
                </span>
              </ListRowActions>
            </ListRow>
          </DataListItem>
        ))}
      </DataList>
    </div>
  ),
};

/**
 * The current row: a leading bar plus a tint, because the tint alone is one
 * step above hover and cannot tell the two apart.
 */
export const Active: Story = {
  render: () => (
    <div className="w-[560px] max-w-full">
      <DataList>
        <DataListItem>
          <ListRow>
            <ListRowContent>
              <ListRowTitle>w/gh</ListRowTitle>
            </ListRowContent>
          </ListRow>
        </DataListItem>
        <DataListItem>
          <ListRow active>
            <ListRowContent>
              <ListRowTitle>w/gmail (current)</ListRowTitle>
            </ListRowContent>
          </ListRow>
        </DataListItem>
        <DataListItem>
          <ListRow>
            <ListRowContent>
              <ListRowTitle>w/cal</ListRowTitle>
            </ListRowContent>
          </ListRow>
        </DataListItem>
      </DataList>
    </div>
  ),
};

export const TrailingWithActions: Story = {
  render: () => (
    <div className="w-full max-w-2xl">
      <DataList>
        <DataListItem>
          <ListRow interactive={false}>
            <ListRowContent>
              <ListRowTitle>Weekly studio reminder</ListRowTitle>
              <ListRowMeta>Fridays at 10:00</ListRowMeta>
            </ListRowContent>
            <ListRowTrailing>
              Last delivered December 15 at 10:00
            </ListRowTrailing>
            <ListRowActions>
              <Button variant="outline" size="sm">
                View history
              </Button>
              <Button variant="outline" size="sm">
                Change schedule
              </Button>
            </ListRowActions>
          </ListRow>
        </DataListItem>
      </DataList>
    </div>
  ),
};
