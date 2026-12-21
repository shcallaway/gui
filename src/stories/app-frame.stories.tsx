import type { Meta, StoryObj } from "@storybook/react-vite";
import { Inbox, Settings, Users } from "lucide-react";

import { Alert, AlertDescription } from "../primitives/alert";
import { Button } from "../primitives/button";
import { AppFooter } from "../layouts/layout";
import { AppHeaderBrand } from "../layouts/app-header";
import { AppFrame, type AppNavEntry } from "../layouts/app-frame";
import { Page } from "../layouts/page";
import { PageHeader } from "../components/page-header";
import { phone390 } from "./_helpers";

const meta = {
  title: "Layouts/AppFrame",
  component: AppFrame,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    brand: <AppHeaderBrand>approvals</AppHeaderBrand>,
    mobileNavTitle: "Approvals",
    account: (
      <Button variant="ghost" size="sm">
        Sign out
      </Button>
    ),
    // The model is data: no per-app Shell, no per-app link wrappers.
    isActive: (item) => item.to === "/policies",
  },
  render: (args) => (
    <AppFrame {...args}>
      <Page archetype="app">
        <PageHeader
          title="Policies"
          description="Rules that decide what runs without asking."
        />
      </Page>
    </AppFrame>
  ),
} satisfies Meta<typeof AppFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

const nav: AppNavEntry[] = [
  { to: "/", label: "Approvals", badge: 3 },
  { to: "/passkeys", label: "Passkeys" },
  { to: "/policies", label: "Policies" },
];

export const Default: Story = { args: { nav } };

const grouped: AppNavEntry[] = [
  {
    items: [
      { to: "/", label: "Inbox", icon: <Inbox />, badge: 12 },
      { to: "/people", label: "People", icon: <Users /> },
    ],
  },
  {
    label: "Admin",
    items: [{ to: "/policies", label: "Policies", icon: <Settings /> }],
  },
];

export const SidebarPlacement: Story = {
  args: { nav: grouped, navPlacement: "sidebar" },
};

export const Empty: Story = { args: {} };

/** A short page: the footer sits at the bottom of the viewport. */
export const ShortPageFooter: Story = {
  args: { nav },
  render: (args) => (
    <AppFrame {...args}>
      <Page archetype="app">
        <PageHeader title="Policies" description="A short page." />
      </Page>
      <AppFooter>© 2026 Example</AppFooter>
    </AppFrame>
  ),
};

export const LongText: Story = {
  args: {
    brand: (
      <AppHeaderBrand>
        a-deliberately-long-unbroken-application-name
      </AppHeaderBrand>
    ),
    nav: [
      {
        to: "/",
        label:
          "A deliberately long navigation label that must not break the bar",
        badge: 1280,
      },
      { to: "/policies", label: "Policies" },
    ],
  },
};

export const ErrorState: Story = {
  args: {
    nav: [
      { to: "/", label: "Approvals" },
      { to: "/policies", label: "Policies", disabled: true },
    ],
  },
  render: (args) => (
    <AppFrame {...args}>
      <Page archetype="app">
        <Alert tone="danger">
          <AlertDescription>
            Policies are unavailable right now.
          </AlertDescription>
        </Alert>
      </Page>
    </AppFrame>
  ),
};

export const Mobile390: Story = { ...phone390, args: { nav } };

/** The node props still work and replace the part they name. */
export const NodeProps: Story = {
  args: {
    navigation: <span className="text-ui text-muted-foreground">custom</span>,
  },
};
