import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Bell,
  Fingerprint,
  Inbox,
  ScrollText,
  ToggleRight,
} from "lucide-react";

import { Field } from "../components/field";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/table";
import { EmptyState } from "../compositions/empty-state";
import { SettingsSection } from "../compositions/settings-section";
import { AppShell } from "../layouts/app-shell";
import { DetailPage } from "../layouts/detail-page";
import { FormPage } from "../layouts/form-page";
import { ListPage } from "../layouts/list-page";
import { ReportPage } from "../layouts/report-page";
import { SettingsPage } from "../layouts/settings-page";
import { Badge } from "../primitives/badge";
import { Button } from "../primitives/button";
import { Card, CardBody } from "../primitives/card";
import { Input } from "../primitives/input";
/**
 * The one app shell: shadcn's sidebar layout. A collapsible sidebar with the
 * brand, grouped navigation and the account menu in its footer (a sheet on a
 * phone), and a header with the sidebar trigger and the breadcrumb. Pages
 * (`ListPage`, `DetailPage`, `SettingsPage`, `FormPage`, `ReportPage`) render
 * inside it. There are no frame widths or alternative frames.
 */
import { noop } from "./_helpers";

const meta = {
  title: "Layouts/AppShell",
  component: AppShell,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AppShell>;

export default meta;
type Story = StoryObj<typeof meta>;

const nav = (active: string) => [
  {
    items: [
      {
        to: "/",
        label: "Approvals",
        icon: <Inbox />,
        badge: 3,
        active: active === "/",
      },
      {
        to: "/mode",
        label: "Approval mode",
        icon: <ToggleRight />,
        active: active === "/mode",
      },
      {
        to: "/passkeys",
        label: "Passkeys",
        icon: <Fingerprint />,
        active: active === "/passkeys",
      },
    ],
  },
  {
    label: "Settings",
    items: [
      {
        to: "/policies",
        label: "Policies",
        icon: <ScrollText />,
        active: active === "/policies",
      },
      {
        to: "/notifications",
        label: "Notifications",
        icon: <Bell />,
        active: active === "/notifications",
      },
    ],
  },
];

const shell = {
  brand: { name: "Approvals", icon: <Inbox />, href: "#home" },
  user: {
    name: "Ada Example",
    email: "ada@example.com",
    onSignOut: noop,
  },
};

const rows = [
  ["Send email", "Hermes", "9:14 AM", "Pending"],
  ["Create invoice", "Hermes", "8:52 AM", "Pending"],
  ["Delete branch", "Deploy bot", "Yesterday", "Approved"],
];

function ListBody() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Request</TableHead>
          <TableHead>From</TableHead>
          <TableHead>When</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row[0]}>
            {row.map((cell, i) => (
              <TableCell key={cell}>
                {i === 3 ? (
                  <Badge tone={cell === "Pending" ? "warning" : "success"}>
                    {cell}
                  </Badge>
                ) : (
                  cell
                )}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

const renderList: Story["render"] = (args) => (
  <AppShell {...args}>
    <ListPage
      title="Approvals"
      description="Requests waiting for your decision."
      actions={<Button>New request</Button>}
    >
      <ListBody />
    </ListPage>
  </AppShell>
);

export const List: Story = {
  args: { ...shell, nav: nav("/"), breadcrumb: [{ label: "Approvals" }] },
  render: renderList,
};

export const Detail: Story = {
  args: {
    ...shell,
    nav: nav("/"),
    breadcrumb: [
      { label: "Approvals", href: "#home" },
      { label: "Send email" },
    ],
  },
  render: (args) => (
    <AppShell {...args}>
      <DetailPage
        title="Send email"
        actions={
          <>
            <Button variant="outline">Deny</Button>
            <Button>Approve</Button>
          </>
        }
        facts={[
          { label: "Status", value: <Badge tone="warning">Pending</Badge> },
          { label: "Requested by", value: "Hermes" },
          { label: "Created", value: "Nov 22, 2026, 9:14 AM" },
        ]}
      >
        <Card>
          <CardBody>
            Send an email to the landlord about the lease renewal.
          </CardBody>
        </Card>
      </DetailPage>
    </AppShell>
  ),
};

export const Settings: Story = {
  args: {
    ...shell,
    nav: nav("/notifications"),
    breadcrumb: [{ label: "Notifications" }],
  },
  render: (args) => (
    <AppShell {...args}>
      <SettingsPage title="Notifications">
        <SettingsSection title="Email" description="Where decisions are sent.">
          <Field label="Address">
            <Input defaultValue="ada@example.com" />
          </Field>
        </SettingsSection>
        <SettingsSection title="Push">
          <Button variant="outline">Enable on this device</Button>
        </SettingsSection>
      </SettingsPage>
    </AppShell>
  ),
};

export const Form: Story = {
  args: {
    ...shell,
    nav: nav("/policies"),
    breadcrumb: [{ label: "Policies", href: "#home" }, { label: "New policy" }],
  },
  render: (args) => (
    <AppShell {...args}>
      <FormPage title="New policy">
        <Field label="Name">
          <Input placeholder="Auto-approve reads" />
        </Field>
        <Field label="Server">
          <Input placeholder="calendar" />
        </Field>
        <Button className="self-start">Create policy</Button>
      </FormPage>
    </AppShell>
  ),
};

export const Report: Story = {
  args: { ...shell, nav: nav("/"), breadcrumb: [{ label: "Usage" }] },
  render: (args) => (
    <AppShell {...args}>
      <ReportPage
        title="Usage"
        window="Last 30 days"
        stats={[
          { label: "Requests", value: "1,284", detail: "+12%" },
          { label: "Approved", value: "1,190" },
          { label: "Denied", value: "94" },
        ]}
      >
        <ListBody />
      </ReportPage>
    </AppShell>
  ),
};

export const Empty: Story = {
  args: { ...shell, nav: nav("/"), breadcrumb: [{ label: "Approvals" }] },
  render: (args) => (
    <AppShell {...args}>
      <ListPage
        title="Approvals"
        status="empty"
        emptyState={
          <EmptyState
            title="Nothing to approve"
            description="New requests show up here."
          />
        }
      />
    </AppShell>
  ),
};

export const Loading: Story = {
  args: { ...shell, nav: nav("/"), breadcrumb: [{ label: "Approvals" }] },
  render: (args) => (
    <AppShell {...args}>
      <ListPage title="Approvals" status="loading" />
    </AppShell>
  ),
};

export const Collapsed: Story = {
  args: {
    ...shell,
    nav: nav("/"),
    breadcrumb: [{ label: "Approvals" }],
    defaultOpen: false,
  },
  render: renderList,
};
