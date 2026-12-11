import type { Meta, StoryObj } from "@storybook/react-vite";

import { FilterBar } from "../components/filter-bar";
import {
  DataList,
  DataListItem,
  ListRow,
  ListRowActions,
  ListRowContent,
  ListRowMeta,
  ListRowTitle,
} from "../components/list-row";
import { Pagination } from "../components/pagination";
import { EntityListPage } from "../layouts/entity-list-page";
import { Button } from "../primitives/button";
import { phone390 } from "./_helpers";

/**
 * The entity list template: header, filter bar, one flat list, pager. The
 * filter bar never moves when the area under it changes state.
 */
const meta = {
  title: "Layouts/EntityListPage",
  component: EntityListPage,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof EntityListPage>;

export default meta;
type Story = StoryObj<typeof meta>;

const rows = (names: string[]) => (
  <DataList>
    {names.map((name) => (
      <DataListItem key={name}>
        <ListRow interactive={false}>
          <ListRowContent>
            <ListRowTitle>{name}</ListRowTitle>
            <ListRowMeta>
              <span>12 hits</span>
              <span>2h ago</span>
            </ListRowMeta>
          </ListRowContent>
          <ListRowActions>
            <Button size="sm" variant="ghost">
              Edit
            </Button>
          </ListRowActions>
        </ListRow>
      </DataListItem>
    ))}
  </DataList>
);

const common = {
  breadcrumbs: [{ label: "Warp", href: "#warp" }, { label: "Links" }],
  title: "Links",
  description: "Short names that open a saved URL.",
  actions: <Button>New link</Button>,
  filters: (
    <FilterBar search={{ placeholder: "Search links" }} trailing="3 links" />
  ),
};

export const Default: Story = {
  args: {
    ...common,
    children: rows(["w/gh", "w/gmail", "w/cal"]),
    pagination: <Pagination page={1} pageCount={4} total={90} pageSize={25} />,
  },
};

/** Nothing exists yet: a first-run state with the next action. */
export const Empty: Story = {
  args: {
    ...common,
    status: "empty",
  },
};

/** Items exist but none match the search or filters. */
export const NoResults: Story = {
  args: { ...common, status: "no-results", onClearFilters: () => {} },
};

export const Loading: Story = { args: { ...common, status: "loading" } };

export const ErrorState: Story = {
  args: {
    ...common,
    status: "error",
    error: "The links service did not answer.",
    onRetry: () => {},
  },
};

export const LongText: Story = {
  args: {
    ...common,
    title:
      "a-deliberately-long-unbroken-list-title-that-must-wrap-inside-the-column",
    children: rows([
      "a-deliberately-long-unbroken-link-name-that-must-wrap-inside-its-row-and-never-widen-the-page",
      "w/gh",
    ]),
  },
};

export const Mobile390: Story = { ...phone390, ...Default };
