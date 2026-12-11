import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Brain,
  Inbox,
  LayoutDashboard,
  Plug,
  Search,
  Settings,
} from "lucide-react";

import {
  AppAccountMenu,
  AppHeader,
  AppHeaderBrand,
  AppHeaderLink,
} from "../layouts/app-header";
import {
  AppNav,
  AppShellFrame,
  AppSidebar,
  AppSidebarLabel,
  AppSidebarLink,
  AppSidebarSection,
} from "../layouts/app-shell";
import { AppFrame } from "../layouts/app-frame";
import { AuthCard, AuthDivider, AuthHeader, AuthScreen } from "../layouts/auth";
import {
  BreadcrumbCurrent,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
  Breadcrumbs,
} from "../primitives/breadcrumbs";
import { Badge } from "../primitives/badge";
import { Button } from "../primitives/button";
import { CodeBlock } from "../components/code-block";
import { Field } from "../components/field";
import { Input } from "../primitives/input";
import { Kbd, KbdGroup } from "../primitives/kbd";
import { DataList, DataListItem, ListRow } from "../components/list-row";
import { Page } from "../layouts/page";
import { PageHeader } from "../components/page-header";
import { PageSection } from "../compositions/page-section";
import { SectionDescription } from "../compositions/section-description";
import { SectionHeader } from "../compositions/section-header";
import { SectionLabel } from "../primitives/section-label";
import { Stat, StatGrid, StatLabel, StatValue } from "../components/stat";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../primitives/tabs";
import { PageDescription, PageTitle } from "../primitives/typography";

const meta = {
  title: "Layouts/Page examples",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const navigation = (
  <AppSidebar>
    <AppSidebarSection>
      <AppSidebarLabel>Workspace</AppSidebarLabel>
      <AppSidebarLink
        href="#overview"
        active
        icon={<LayoutDashboard aria-hidden="true" />}
      >
        Overview
      </AppSidebarLink>
      <AppSidebarLink
        href="#inbox"
        icon={<Inbox aria-hidden="true" />}
        trailing="12"
      >
        Inbox
      </AppSidebarLink>
      <AppSidebarLink href="#memories" icon={<Brain aria-hidden="true" />}>
        Memories
      </AppSidebarLink>
    </AppSidebarSection>
    <AppSidebarSection>
      <AppSidebarLabel>Settings</AppSidebarLabel>
      <AppSidebarLink href="#sources" icon={<Plug aria-hidden="true" />}>
        Sources
      </AppSidebarLink>
      <AppSidebarLink href="#settings" icon={<Settings aria-hidden="true" />}>
        Preferences
      </AppSidebarLink>
    </AppSidebarSection>
  </AppSidebar>
);

const recent = [
  {
    name: "Deployment conventions",
    status: "Synced",
    variant: "success",
    hits: 342,
    updated: "2m ago",
  },
  {
    name: "UI decisions",
    status: "Stale",
    variant: "warning",
    hits: 87,
    updated: "3d ago",
  },
  {
    name: "Release checklist",
    status: "Indexing",
    variant: "info",
    hits: 1204,
    updated: "1h ago",
  },
  {
    name: "Incident 2026-10-02",
    status: "Failed",
    variant: "destructive",
    hits: 9,
    updated: "5d ago",
  },
] as const;

const headerNavigation = (
  <AppNav>
    <AppHeaderLink active>Overview</AppHeaderLink>
    <AppHeaderLink>Memories</AppHeaderLink>
    <AppHeaderLink>Settings</AppHeaderLink>
  </AppNav>
);

export const StandardApplicationFrame: Story = {
  render: () => (
    <AppFrame
      brand={<AppHeaderBrand>memory</AppHeaderBrand>}
      navigation={headerNavigation}
      mobileNavigation={navigation}
      mobileNavTitle="Memory navigation"
      account={<AppAccountMenu label="you@example.com" onSignOut={() => {}} />}
    >
      <Page archetype="app">
        <PageHeader actions={<Button>New memory</Button>}>
          <PageTitle>Overview</PageTitle>
          <PageDescription>Your workspace at a glance.</PageDescription>
        </PageHeader>
        <PageSection>
          <SectionHeader title="Recent memories">
            <SectionDescription>
              Context saved by your agents.
            </SectionDescription>
          </SectionHeader>
          <DataList>
            {["Deployment conventions", "UI decisions"].map((item) => (
              <DataListItem key={item}>
                <ListRow>{item}</ListRow>
              </DataListItem>
            ))}
          </DataList>
        </PageSection>
      </Page>
    </AppFrame>
  ),
};

export const ApplicationShell: Story = {
  render: () => (
    <AppShellFrame
      header={
        <AppHeader
          brand={<AppHeaderBrand>memory</AppHeaderBrand>}
          mobileNav={navigation}
          mobileNavTitle="Memory navigation"
          right={
            <>
              <Button variant="ghost" size="sm">
                <Search aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <KbdGroup className="hidden sm:inline-flex">
                  <Kbd>⌘</Kbd>
                  <Kbd>K</Kbd>
                </KbdGroup>
              </Button>
              <Button size="sm">Add memory</Button>
            </>
          }
        />
      }
      sidebar={navigation}
    >
      <Page archetype="app">
        <Breadcrumbs>
          <BreadcrumbList>
            <BreadcrumbItem>Workspace</BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbCurrent>Overview</BreadcrumbCurrent>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumbs>
        <PageHeader actions={<Button>New memory</Button>}>
          <PageTitle>Overview</PageTitle>
          <PageDescription>Your workspace at a glance.</PageDescription>
        </PageHeader>
        <StatGrid>
          <Stat>
            <StatValue>1,284</StatValue>
            <StatLabel>Memories</StatLabel>
          </Stat>
          <Stat>
            <StatValue>12</StatValue>
            <StatLabel>Inbox</StatLabel>
          </Stat>
          <Stat>
            <StatValue>98.7%</StatValue>
            <StatLabel>Recall hit rate</StatLabel>
          </Stat>
        </StatGrid>
        <Tabs defaultValue="recent">
          <TabsList>
            <TabsTrigger value="recent">Recent</TabsTrigger>
            <TabsTrigger value="sources">Sources</TabsTrigger>
            <TabsTrigger value="snippet">Install</TabsTrigger>
          </TabsList>
          <TabsContent value="recent" className="space-y-2">
            <SectionLabel count={recent.length}>Recent memories</SectionLabel>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Memory</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead numeric>Hits</TableHead>
                  <TableHead numeric>Updated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recent.map((r) => (
                  <TableRow key={r.name}>
                    <TableCell className="font-medium">{r.name}</TableCell>
                    <TableCell>
                      <Badge variant={r.variant} dot>
                        {r.status}
                      </Badge>
                    </TableCell>
                    <TableCell numeric>
                      {r.hits.toLocaleString("en-US")}
                    </TableCell>
                    <TableCell numeric className="text-muted-foreground">
                      {r.updated}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
          <TabsContent value="sources">Connected sources</TabsContent>
          <TabsContent value="snippet">
            <CodeBlock label="Install" value="bun add @shcallaway/gui" />
          </TabsContent>
        </Tabs>
      </Page>
    </AppShellFrame>
  ),
};

export const Authentication: Story = {
  render: () => (
    <Page archetype="auth">
      <AuthCard>
        <AuthHeader>
          <PageTitle>Welcome back</PageTitle>
          <PageDescription>Sign in to continue.</PageDescription>
        </AuthHeader>
        <Button className="w-full">Continue with GitHub</Button>
        <AuthDivider />
        <Field label="Email">
          <Input type="email" placeholder="you@example.com" />
        </Field>
      </AuthCard>
    </Page>
  ),
};

export const AuthenticationScreen: Story = {
  render: () => (
    <AuthScreen
      title="Memory"
      description="Durable context for every coding agent."
      footer="Private by default"
    >
      <Field label="Email">
        <Input type="email" placeholder="you@example.com" />
      </Field>
      <Button className="mt-4 w-full">Send magic link</Button>
    </AuthScreen>
  ),
};
