import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  DataList,
  DataListItem,
  ListRow,
  ListRowContent,
  ListRowTitle,
} from "../components/list-row";
import { DetailPage } from "../layouts/detail-page";
import { Badge } from "../primitives/badge";
import { Button } from "../primitives/button";
import { Card, CardBody } from "../primitives/card";
import { phone390 } from "./_helpers";

/**
 * The detail template: header, the body next to a properties column, then a
 * related section at the end.
 */
const meta = {
  title: "Layouts/DetailPage",
  component: DetailPage,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof DetailPage>;

export default meta;
type Story = StoryObj<typeof meta>;

const facts = [
  { label: "Status", value: <Badge tone="warning">Pending</Badge> },
  { label: "Requested by", value: "Hermes" },
  { label: "Created", value: "Nov 22, 2026, 9:14 AM" },
  { label: "Expires", value: "In 3 hours" },
];

const body = (
  <Card>
    <CardBody>Send an email to the landlord about the lease renewal.</CardBody>
  </Card>
);

const related = (
  <DataList>
    <DataListItem>
      <ListRow>
        <ListRowContent>
          <ListRowTitle>Lease renewal.pdf</ListRowTitle>
        </ListRowContent>
      </ListRow>
    </DataListItem>
  </DataList>
);

const common = {
  breadcrumbs: [
    { label: "Approvals", href: "#approvals" },
    { label: "Send email" },
  ],
  title: "Send email",
  actions: (
    <>
      <Button variant="outline">Deny</Button>
      <Button>Approve</Button>
    </>
  ),
};

export const Default: Story = {
  args: { ...common, facts, related, children: body },
};

/** No facts: the body takes the whole width. */
export const Empty: Story = { args: { ...common, children: body } };

export const Loading: Story = { args: { ...common, status: "loading" } };

export const ErrorState: Story = {
  args: {
    ...common,
    status: "error",
    error: "This request no longer exists.",
    onRetry: () => {},
  },
};

export const LongText: Story = {
  args: {
    ...common,
    title:
      "a-deliberately-long-unbroken-request-title-that-must-wrap-inside-the-column",
    facts: [
      ...facts,
      {
        label: "Resource",
        value:
          "https://example.com/a/path/that/keeps-going-and-never-has-a-place-to-break",
      },
    ],
    related,
    children: body,
  },
};

export const Mobile390: Story = { ...phone390, ...Default };
