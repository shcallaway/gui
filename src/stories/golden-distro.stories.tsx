import { useMemo, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  AppFrame,
  AppHeaderBrand,
  Badge,
  Button,
  DataList,
  DataListItem,
  EmptyState,
  EntityListPage,
  FilterBar,
  ListRow,
  ListRowActions,
  ListRowContent,
  ListRowDescription,
  ListRowMeta,
  ListRowTitle,
} from "../index";
import type { EntityListStatus } from "../index";
import { phone390 } from "./_helpers";

/**
 * Reference screen: a sample release catalog. An entity list on the narrow
 * `default` layout: the header, one search, one flat list of releases with a
 * single action each. Replaces the single outlined card. Composed only from
 * gui templates and components.
 */
const meta = {
  title: "Golden/Distro catalog",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

interface Release {
  name: string;
  version: string;
  description: string;
  platform: string;
  updated: string;
}

const releases: Release[] = [
  {
    name: "Playlist Builder",
    version: "v0.2.12",
    description: "DJ library curation and triage app for macOS.",
    platform: "macOS",
    updated: "Nov 19",
  },
  {
    name: "Bookmarks for Chrome",
    version: "v1.4.0",
    description: "Open saved links with short browser shortcuts.",
    platform: "Chrome extension",
    updated: "Nov 8",
  },
  {
    name: "Session Tracker CLI",
    version: "v0.9.3",
    description:
      "Report coding-agent sessions to Session Tracker from the terminal.",
    platform: "macOS, Linux",
    updated: "Oct 27",
  },
];

const nav = [
  { label: "Downloads", href: "#downloads", active: true },
  { label: "Admin", href: "#admin" },
];

function Catalog({
  items = releases,
  forced,
}: {
  items?: Release[];
  forced?: EntityListStatus;
}) {
  const [query, setQuery] = useState("");
  const matches = useMemo(
    () =>
      items.filter((release) =>
        `${release.name} ${release.description}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      ),
    [items, query],
  );
  const status: EntityListStatus =
    forced ??
    (items.length === 0
      ? "empty"
      : matches.length === 0
        ? "no-results"
        : "ready");

  return (
    <AppFrame brand={<AppHeaderBrand>Releases</AppHeaderBrand>} nav={nav}>
      <EntityListPage
        layout="default"
        title="Downloads"
        description="Files and software distributed by Jordan Lee."
        status={status}
        error="The catalog didn't load."
        onRetry={() => {}}
        emptyState={
          <EmptyState
            title="Nothing published yet"
            description="Releases appear here as soon as one is marked public."
          />
        }
        onClearFilters={() => setQuery("")}
        filters={
          <FilterBar
            search={{
              value: query,
              onChange: (event) => setQuery(event.target.value),
              placeholder: "Search downloads",
            }}
          />
        }
      >
        <DataList>
          {matches.map((release) => (
            <DataListItem key={release.name}>
              <ListRow interactive={false} className="py-3">
                <ListRowContent>
                  <ListRowTitle>
                    <span className="font-medium">{release.name}</span>
                    <Badge tone="success">{release.version}</Badge>
                  </ListRowTitle>
                  <ListRowDescription>{release.description}</ListRowDescription>
                  <ListRowMeta>
                    <span>{release.platform}</span>
                    <span>Updated {release.updated}</span>
                  </ListRowMeta>
                </ListRowContent>
                <ListRowActions>
                  <Button asChild variant="outline" size="sm">
                    <a href={`#download-${release.name}`}>Download</a>
                  </Button>
                </ListRowActions>
              </ListRow>
            </DataListItem>
          ))}
        </DataList>
      </EntityListPage>
    </AppFrame>
  );
}

export const Default: Story = { render: () => <Catalog /> };

export const Phone390: Story = { ...phone390, render: () => <Catalog /> };

/** The first run: nothing is public yet. */
export const Empty: Story = { render: () => <Catalog items={[]} /> };

export const NoResults: Story = {
  render: () => <Catalog forced="no-results" />,
};

export const Loading: Story = { render: () => <Catalog forced="loading" /> };

export const ErrorState: Story = { render: () => <Catalog forced="error" /> };

export const LongText: Story = {
  render: () => (
    <Catalog
      items={[
        {
          name: "A-deliberately-long-unbroken-release-name-that-must-wrap-inside-its-row",
          version: "v10.20.300-beta.4+build.5678",
          description:
            "A long description that runs well past one line, with a-token-that-has-no-spaces-at-all-and-must-break-somewhere.",
          platform:
            "macOS, Linux, Windows, and a platform with a very long name",
          updated: "Nov 19",
        },
        ...releases.slice(0, 1),
      ]}
    />
  ),
};
