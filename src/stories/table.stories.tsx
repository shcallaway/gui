import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  TableSkeletonRows,
  type TableSortDirection,
} from "../components/table";
import { Badge } from "../primitives/badge";
import { Checkbox } from "../primitives/checkbox";
import { SectionLabel } from "../primitives/section-label";

const meta = {
  title: "Components/Table",
  component: Table,
  tags: ["autodocs"],
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

const rows = [
  { tool: "Bash", uses: 8210, p50: "112 ms", failRate: "4.9%", status: "ok" },
  { tool: "Read", uses: 6400, p50: "8 ms", failRate: "0.6%", status: "ok" },
  { tool: "Edit", uses: 3100, p50: "21 ms", failRate: "12.5%", status: "warn" },
  { tool: "Grep", uses: 1874, p50: "44 ms", failRate: "1.1%", status: "ok" },
  {
    tool: "WebFetch",
    uses: 412,
    p50: "1,204 ms",
    failRate: "31.0%",
    status: "fail",
  },
] as const;

const STATUS = {
  ok: { variant: "success", label: "Healthy" },
  warn: { variant: "warning", label: "Flaky" },
  fail: { variant: "destructive", label: "Failing" },
} as const;

export const Default: Story = {
  render: () => (
    <div className="w-[560px] space-y-2">
      <SectionLabel count={rows.length}>Tools</SectionLabel>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tool</TableHead>
            <TableHead>Status</TableHead>
            <TableHead numeric>Uses</TableHead>
            <TableHead numeric>p50</TableHead>
            <TableHead numeric>Fail rate</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.tool}>
              <TableCell className="font-medium">{r.tool}</TableCell>
              <TableCell>
                <Badge variant={STATUS[r.status].variant} dot>
                  {STATUS[r.status].label}
                </Badge>
              </TableCell>
              <TableCell numeric>{r.uses.toLocaleString("en-US")}</TableCell>
              <TableCell numeric className="text-muted-foreground">
                {r.p50}
              </TableCell>
              <TableCell numeric>{r.failRate}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
};

type Row = (typeof rows)[number];
type SortKey = "tool" | "uses" | "failRate";

const sortValue = (r: Row, key: SortKey) =>
  key === "failRate" ? Number.parseFloat(r.failRate) : r[key];

function compare(a: string | number, b: string | number): number {
  if (a < b) return -1;
  return a > b ? 1 : 0;
}

function selectAllState(
  all: boolean,
  some: boolean,
): boolean | "indeterminate" {
  if (all) return true;
  return some ? "indeterminate" : false;
}

function SelectableTable() {
  const [sort, setSort] = React.useState<{
    key: SortKey;
    dir: Exclude<TableSortDirection, "none">;
  }>({ key: "uses", dir: "desc" });
  const [selected, setSelected] = React.useState<Set<string>>(
    () => new Set(["Read", "Edit"]),
  );

  const sorted = rows.toSorted((a, b) => {
    const cmp = compare(sortValue(a, sort.key), sortValue(b, sort.key));
    return sort.dir === "asc" ? cmp : -cmp;
  });
  const headerSort = (key: SortKey): TableSortDirection =>
    sort.key === key ? sort.dir : "none";
  const toggleSort = (key: SortKey) => {
    setSort((s) =>
      s.key === key
        ? { key, dir: s.dir === "asc" ? "desc" : "asc" }
        : { key, dir: key === "tool" ? "asc" : "desc" },
    );
  };
  const all = selected.size === rows.length;
  const some = selected.size > 0 && !all;

  return (
    <div className="w-[600px] space-y-2">
      <SectionLabel
        count={rows.length}
        right={
          <span className="text-xs text-muted-foreground">
            {selected.size} selected
          </span>
        }
      >
        Tools
      </SectionLabel>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead checkbox>
              <Checkbox
                aria-label="Select all rows"
                checked={selectAllState(all, some)}
                onCheckedChange={(v) => {
                  setSelected(
                    v !== false ? new Set(rows.map((r) => r.tool)) : new Set(),
                  );
                }}
              />
            </TableHead>
            <TableHead
              sort={headerSort("tool")}
              onSort={() => {
                toggleSort("tool");
              }}
            >
              Tool
            </TableHead>
            <TableHead>Status</TableHead>
            <TableHead
              numeric
              sort={headerSort("uses")}
              onSort={() => {
                toggleSort("uses");
              }}
            >
              Uses
            </TableHead>
            <TableHead
              numeric
              sort={headerSort("failRate")}
              onSort={() => {
                toggleSort("failRate");
              }}
            >
              Fail rate
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map((r) => {
            const isSelected = selected.has(r.tool);
            return (
              <TableRow key={r.tool} selected={isSelected}>
                <TableCell checkbox>
                  <Checkbox
                    aria-label={`Select ${r.tool}`}
                    checked={isSelected}
                    onCheckedChange={(v) => {
                      setSelected((prev) => {
                        const next = new Set(prev);
                        if (v !== false) next.add(r.tool);
                        else next.delete(r.tool);
                        return next;
                      });
                    }}
                  />
                </TableCell>
                <TableCell className="font-medium">{r.tool}</TableCell>
                <TableCell>
                  <Badge variant={STATUS[r.status].variant} dot>
                    {STATUS[r.status].label}
                  </Badge>
                </TableCell>
                <TableCell numeric>{r.uses.toLocaleString("en-US")}</TableCell>
                <TableCell numeric>{r.failRate}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

/** Sortable headers (`sort` + `onSort`), a checkbox column and selected rows. */
export const SelectionAndSort: Story = {
  render: () => <SelectableTable />,
};

const manyRows = Array.from({ length: 24 }, (_, i) => ({
  id: `evt_${(1000 + i * 37).toString(16)}`,
  kind: ["deploy", "build", "rollback", "alert"][i % 4],
  ms: 40 + ((i * 53) % 900),
}));

/** `stickyHeader` pins the header inside a height-capped container. */
export const StickyHeader: Story = {
  render: () => (
    <div className="w-[480px]">
      <Table stickyHeader containerClassName="max-h-64">
        <TableHeader>
          <TableRow>
            <TableHead>Event</TableHead>
            <TableHead>Kind</TableHead>
            <TableHead numeric>Duration</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {manyRows.map((r) => (
            <TableRow key={r.id}>
              <TableCell className="font-mono text-xs">{r.id}</TableCell>
              <TableCell className="text-muted-foreground">{r.kind}</TableCell>
              <TableCell numeric>{r.ms} ms</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
};

/** `TableSkeletonRows` keeps the 32px rhythm while data loads. */
export const Loading: Story = {
  render: () => (
    <div className="w-[560px]">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tool</TableHead>
            <TableHead>Status</TableHead>
            <TableHead numeric>Uses</TableHead>
            <TableHead numeric>Fail rate</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody aria-busy="true">
          <TableSkeletonRows rows={5} columns={4} />
        </TableBody>
      </Table>
    </div>
  ),
};

export const CaptionAndFooter: Story = {
  render: () => (
    <Table>
      <TableCaption>Tool usage, last 7 days</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Tool</TableHead>
          <TableHead>Uses</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.slice(0, 3).map((row) => (
          <TableRow key={row.tool}>
            <TableCell>{row.tool}</TableCell>
            <TableCell>{row.uses}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell>17,710</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
};
