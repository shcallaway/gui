import { useMemo, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  AppAccountMenu,
  AppFrame,
  AppHeaderBrand,
  Button,
  EmptyState,
  EntityListPage,
  FilterBar,
  Pagination,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TextLink,
} from "../index";
import type { EntityListStatus } from "../index";
import { phone390 } from "./_helpers";

/**
 * Reference screen: Drive's file list. An entity list inside the app frame:
 * linked breadcrumb, title with the two actions, one filter bar, one flat
 * table, one pager. Replaces the heading-less list with mono file names.
 * Composed only from gui templates and components.
 */
const meta = {
  title: "Examples/Drive files",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

interface DriveFile {
  name: string;
  kind: "Folder" | "Image" | "PDF" | "Document" | "Archive";
  size: string;
  modified: string;
}

const kinds = ["Folder", "Image", "PDF", "Document", "Archive"] as const;

const files: DriveFile[] = [
  {
    name: "spring-campaign-assets",
    kind: "Folder",
    size: "38 items",
    modified: "Nov 22",
  },
  {
    name: "spring-campaign-drafts",
    kind: "Folder",
    size: "15 items",
    modified: "Nov 22",
  },
  {
    name: "Photo selection.jpg",
    kind: "Image",
    size: "412 KB",
    modified: "Nov 22",
  },
  {
    name: "workspace_style_guide.pdf",
    kind: "PDF",
    size: "1.8 MB",
    modified: "Nov 22",
  },
  {
    name: "Workshop materials",
    kind: "Folder",
    size: "9 items",
    modified: "Nov 18",
  },
  {
    name: "Workshop agenda.pdf",
    kind: "PDF",
    size: "624 KB",
    modified: "Nov 14",
  },
  {
    name: "photo-library-backup.zip",
    kind: "Archive",
    size: "2.1 GB",
    modified: "Nov 12",
  },
  {
    name: "Meeting notes.md",
    kind: "Document",
    size: "6 KB",
    modified: "Nov 10",
  },
  {
    name: "Garden map.jpg",
    kind: "Image",
    size: "1.2 MB",
    modified: "Oct 30",
  },
  {
    name: "Website screenshots",
    kind: "Folder",
    size: "212 items",
    modified: "Oct 28",
  },
  { name: "Roadmap Q4.pdf", kind: "PDF", size: "340 KB", modified: "Oct 24" },
  { name: "Invoice 1042.pdf", kind: "PDF", size: "88 KB", modified: "Oct 19" },
  {
    name: "Mix 2026-10.zip",
    kind: "Archive",
    size: "640 MB",
    modified: "Oct 16",
  },
  {
    name: "Equipment checklist.pdf",
    kind: "PDF",
    size: "4.6 MB",
    modified: "Oct 9",
  },
  {
    name: "Launch assets",
    kind: "Folder",
    size: "64 items",
    modified: "Oct 2",
  },
  {
    name: "Reading list.md",
    kind: "Document",
    size: "3 KB",
    modified: "Sep 28",
  },
  { name: "Logo.png", kind: "Image", size: "54 KB", modified: "Sep 21" },
  {
    name: "Wedding photos",
    kind: "Folder",
    size: "480 items",
    modified: "Sep 14",
  },
  {
    name: "Insurance policy.pdf",
    kind: "PDF",
    size: "910 KB",
    modified: "Sep 9",
  },
  {
    name: "Quarterly estimates.pdf",
    kind: "PDF",
    size: "122 KB",
    modified: "Sep 2",
  },
  {
    name: "Podcast outline.md",
    kind: "Document",
    size: "9 KB",
    modified: "Aug 30",
  },
  { name: "Whiteboard.jpg", kind: "Image", size: "2.4 MB", modified: "Aug 22" },
  {
    name: "Archive 2024.zip",
    kind: "Archive",
    size: "880 MB",
    modified: "Aug 11",
  },
  { name: "W-2.pdf", kind: "PDF", size: "76 KB", modified: "Aug 4" },
];

const pageSize = 10;

const nav = [
  { label: "Files", href: "#files", active: true },
  { label: "Shared", href: "#shared" },
  { label: "Trash", href: "#trash" },
];

function DriveFiles({
  items = files,
  forced,
}: {
  items?: DriveFile[];
  /** Pins a state for the story; the real screen derives it from the data. */
  forced?: EntityListStatus;
}) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("");
  const [page, setPage] = useState(1);

  const matches = useMemo(
    () =>
      items.filter(
        (file) =>
          (!kind || file.kind === kind) &&
          file.name.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [items, kind, query],
  );
  const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
  const current = Math.min(page, pageCount);
  const visible = matches.slice((current - 1) * pageSize, current * pageSize);

  const status: EntityListStatus =
    forced ??
    (items.length === 0
      ? "empty"
      : matches.length === 0
        ? "no-results"
        : "ready");

  return (
    <AppFrame
      brand={<AppHeaderBrand>Drive</AppHeaderBrand>}
      nav={nav}
      account={
        <AppAccountMenu label="jordan@example.com" onSignOut={() => {}} />
      }
    >
      <EntityListPage
        breadcrumbs={[
          { label: "Files", href: "#files" },
          { label: "Projects", href: "#projects" },
          { label: "Design system" },
        ]}
        title="Design system"
        description="Screenshots and notes from the gui restructure."
        actions={
          <>
            <Button variant="outline">New folder</Button>
            <Button>Upload</Button>
          </>
        }
        status={status}
        error="The file service didn't answer. Your files are safe."
        onRetry={() => {}}
        emptyState={
          <EmptyState
            title="This folder is empty"
            description="Drop files here, or choose Upload."
          />
        }
        onClearFilters={() => {
          setQuery("");
          setKind("");
          setPage(1);
        }}
        filters={
          <FilterBar
            search={{
              value: query,
              onChange: (event) => {
                setQuery(event.target.value);
                setPage(1);
              },
              placeholder: "Search this folder",
            }}
            trailing={`${matches.length} items`}
          >
            <Select
              aria-label="Type"
              value={kind}
              onChange={(event) => {
                setKind(event.target.value);
                setPage(1);
              }}
              className="w-36"
            >
              <option value="">All types</option>
              {kinds.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </Select>
          </FilterBar>
        }
        pagination={
          pageCount > 1 ? (
            <Pagination
              page={current}
              pageCount={pageCount}
              total={matches.length}
              pageSize={pageSize}
              onPageChange={setPage}
            />
          ) : undefined
        }
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="hidden sm:table-cell">Type</TableHead>
              <TableHead numeric className="hidden sm:table-cell">
                Size
              </TableHead>
              <TableHead numeric className="hidden sm:table-cell">
                Modified
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((file) => (
              <TableRow key={file.name}>
                <TableCell className="w-full max-w-0">
                  <TextLink href={`#${file.name}`} className="block truncate">
                    {file.name}
                  </TextLink>
                  <span className="block truncate text-xs text-muted-foreground sm:hidden">
                    {file.kind} · {file.size} · {file.modified}
                  </span>
                </TableCell>
                <TableCell className="hidden whitespace-nowrap text-muted-foreground sm:table-cell">
                  {file.kind}
                </TableCell>
                <TableCell
                  numeric
                  className="hidden whitespace-nowrap text-muted-foreground sm:table-cell"
                >
                  {file.size}
                </TableCell>
                <TableCell
                  numeric
                  className="hidden whitespace-nowrap text-muted-foreground sm:table-cell"
                >
                  {file.modified}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </EntityListPage>
    </AppFrame>
  );
}

export const Default: Story = { render: () => <DriveFiles /> };

export const Phone390: Story = { ...phone390, render: () => <DriveFiles /> };

/** A folder with nothing in it yet. */
export const Empty: Story = { render: () => <DriveFiles items={[]} /> };

/** Type a query that matches nothing, or pick a type with no files. */
export const NoResults: Story = {
  render: () => <DriveFiles forced="no-results" />,
};

export const Loading: Story = { render: () => <DriveFiles forced="loading" /> };

export const ErrorState: Story = {
  render: () => <DriveFiles forced="error" />,
};

export const LongText: Story = {
  render: () => (
    <DriveFiles
      items={[
        {
          name: "a-deliberately-long-unbroken-file-name-that-must-truncate-inside-its-cell-and-never-push-the-table-wider-than-the-screen.pdf",
          kind: "PDF",
          size: "1.8 MB",
          modified: "Nov 22",
        },
        ...files.slice(0, 4),
      ]}
    />
  ),
};
