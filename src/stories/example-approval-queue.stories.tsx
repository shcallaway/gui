import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  AppAccountMenu,
  AppFrame,
  AppHeaderBrand,
  AppPage,
  Badge,
  Button,
  DataList,
  DataListItem,
  DecisionQueue,
  ListRow,
  ListRowContent,
  ListRowMeta,
  ListRowTitle,
  ListRowTrailing,
  PageSection,
  PageStack,
  SectionHeader,
  StatusLine,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TextLink,
} from "../index";

/**
 * Reference screen: an approval inbox while a temporary auto-approve window
 * runs and one item needs a passkey. The window is a state, so it is one
 * StatusLine with its own Turn off action, not a warning. The one item has
 * its own Deny and Approve; with one item there is no selection. What ran on
 * its own is a capped history list with trailing times, linking to the full
 * view. Composed only from gui templates and components.
 */
const meta = {
  title: "Examples/Approval queue",
  parameters: { layout: "fullscreen" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const nav = [
  { label: "Inbox", href: "#inbox", active: true },
  { label: "Mode", href: "#mode" },
  { label: "Always ask", href: "#always-ask" },
  { label: "Passkeys", href: "#passkeys" },
  { label: "Policies", href: "#policies" },
  { label: "Notifications", href: "#notifications" },
];

const ran = [
  { title: "list_files", meta: "Drive · assistant", time: "2 min ago" },
  {
    title: "Nightly digest",
    meta: "3 items, each reviewed",
    time: "14 min ago",
  },
  { title: "search_messages", meta: "Mail · assistant", time: "31 min ago" },
];

function Inbox() {
  return (
    <AppFrame
      brand={<AppHeaderBrand>Approvals</AppHeaderBrand>}
      nav={nav}
      account={
        <AppAccountMenu label="reviewer@example.com" onSignOut={() => {}} />
      }
    >
      <Tabs asChild defaultValue="pending">
        <AppPage
          title="Approvals"
          status="ready"
          tabs={
            <TabsList aria-label="Approval history">
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="recent">Recent</TabsTrigger>
            </TabsList>
          }
        >
          <TabsContent value="pending" className="mt-0">
            <PageStack rhythm="compact">
              <PageSection>
                <DecisionQueue
                  label="Waiting for you"
                  status={
                    <StatusLine
                      tone="info"
                      action={
                        <Button
                          variant="link"
                          size="sm"
                          className="h-auto min-h-0 p-0"
                        >
                          Turn off
                        </Button>
                      }
                    >
                      Auto-approve on · 42:10 left
                    </StatusLine>
                  }
                  decisions={[
                    { id: "deny", label: "Deny" },
                    { id: "approve", label: "Approve", primary: true },
                  ]}
                  items={[
                    {
                      id: "r1",
                      title: "send_message",
                      badges: (
                        <Badge size="sm" tone="info">
                          Passkey
                        </Badge>
                      ),
                      meta: "Mail · assistant · expires in 9 min",
                      href: "#r1",
                    },
                  ]}
                  onDecide={async () => undefined}
                />
              </PageSection>
              <PageSection>
                <SectionHeader
                  title="Ran on their own · 3"
                  actions={
                    <TextLink muted href="#recent">
                      See all
                    </TextLink>
                  }
                />
                <DataList>
                  {ran.map((row) => (
                    <DataListItem key={row.title}>
                      <ListRow>
                        <ListRowContent>
                          <ListRowTitle>{row.title}</ListRowTitle>
                          <ListRowMeta>{row.meta}</ListRowMeta>
                        </ListRowContent>
                        <ListRowTrailing>{row.time}</ListRowTrailing>
                      </ListRow>
                    </DataListItem>
                  ))}
                </DataList>
              </PageSection>
            </PageStack>
          </TabsContent>
          <TabsContent value="recent" className="mt-0">
            Recent decisions appear here.
          </TabsContent>
        </AppPage>
      </Tabs>
    </AppFrame>
  );
}

export const Default: Story = { render: () => <Inbox /> };
