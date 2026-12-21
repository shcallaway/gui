import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  AppFrame,
  AppHeaderBrand,
  DataList,
  DataListItem,
  ListRow,
  ListRowContent,
  ListRowDescription,
  ListRowTitle,
  MarketingPage,
  PageSection,
  SectionHeader,
  TextLink,
} from "../index";
import { phone390 } from "./_helpers";

/**
 * Reference screen: a fictional project portfolio. A marketing page: a hero with
 * the one h1, then grouped lists of links. Replaces the outlined table with
 * uppercase micro-headers; each group is a SectionHeader over one DataList of
 * linked rows. Composed only from gui templates and components.
 */
const meta = {
  title: "Examples/Home",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

interface Project {
  name: string;
  host: string;
  description: string;
}

const groups: { title: string; projects: Project[] }[] = [
  {
    title: "Web apps",
    projects: [
      {
        name: "Blog",
        host: "blog.example.com",
        description:
          "Personal blog with RSS, Markdown editing, and draft previews.",
      },
      {
        name: "Session Tracker",
        host: "sessions.example.com",
        description:
          "Track coding-agent sessions, costs, and tasks that need attention.",
      },
      {
        name: "Release Catalog",
        host: "releases.example.com",
        description:
          "Host releases and downloads with a public catalog and protected links.",
      },
      {
        name: "File Library",
        host: "files.example.com",
        description:
          "Cloud drive with version history, protected sharing, and agent access.",
      },
      {
        name: "MCP Gateway",
        host: "integrations.example.com",
        description:
          "Connect local and remote MCP servers through one searchable interface.",
      },
      {
        name: "Meme",
        host: "memes.example.com",
        description:
          "Create memes from templates in a visual editor or through an agent.",
      },
      {
        name: "Memory",
        host: "notes.example.com",
        description:
          "Share knowledge across coding-agent sessions, with search and version history.",
      },
      {
        name: "Journal",
        host: "journal.example.com",
        description:
          "Answer daily prompts by email or text and track your reflections over time.",
      },
      {
        name: "Bookmarks",
        host: "bookmarks.example.com",
        description:
          "Open saved links with short browser shortcuts, an API, or an agent.",
      },
    ],
  },
  {
    title: "Libraries",
    projects: [
      {
        name: "GUI",
        host: "gui.example.com",
        description:
          "Shared React components built with Tailwind CSS and Radix, with Storybook docs.",
      },
    ],
  },
  {
    title: "MCP servers",
    projects: [
      {
        name: "Contacts MCP",
        host: "contacts-mcp.example.com",
        description:
          "Search conversations, manage invitations, and send messages.",
      },
      {
        name: "Ledger MCP",
        host: "ledger-mcp.example.com",
        description:
          "Read accounts, transactions, investments, and liabilities from a sample ledger.",
      },
      {
        name: "Inbox MCP",
        host: "inbox-mcp.example.com",
        description:
          "Search and organize direct messages, with sync and sending tools.",
      },
    ],
  },
];

const nav = [
  { label: "Home", href: "#home", active: true },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
];

function Home({ projectGroups = groups }: { projectGroups?: typeof groups }) {
  return (
    <AppFrame brand={<AppHeaderBrand>Jordan Lee</AppHeaderBrand>} nav={nav}>
      <MarketingPage
        title="Hi, I'm Jordan."
        description={
          <>
            I build small tools at{" "}
            <TextLink href="https://studio.example.com">
              Example Studio
            </TextLink>{" "}
            for reading, writing, and organizing projects.
          </>
        }
      >
        {projectGroups.map((group) => (
          <PageSection key={group.title}>
            <SectionHeader title={group.title} />
            <DataList>
              {group.projects.map((project) => (
                <DataListItem key={project.host}>
                  <ListRow asChild>
                    <a href={`#${project.host}`}>
                      <ListRowContent>
                        <ListRowTitle>
                          <span className="font-medium">{project.name}</span>
                          <span className="font-mono text-xs text-muted-foreground">
                            {project.host}
                          </span>
                        </ListRowTitle>
                        <ListRowDescription>
                          {project.description}
                        </ListRowDescription>
                      </ListRowContent>
                    </a>
                  </ListRow>
                </DataListItem>
              ))}
            </DataList>
          </PageSection>
        ))}
      </MarketingPage>
    </AppFrame>
  );
}

export const Default: Story = { render: () => <Home /> };

/** The 390px phone column the house UI is designed against. */
export const Phone390: Story = { ...phone390, render: () => <Home /> };

/** One project with a long unbroken name and description: rows wrap, never overflow. */
export const LongText: Story = {
  render: () => (
    <Home
      projectGroups={[
        {
          title: "Web apps",
          projects: [
            {
              name: "A-deliberately-long-unbroken-project-name-that-must-wrap-inside-its-row",
              host: "a-very-long-subdomain-that-keeps-going-and-going.example.com",
              description:
                "A long description that runs well past one line so the row has to wrap it, with a-token-that-has-no-spaces-at-all-and-must-break-somewhere.",
            },
            groups[0].projects[0],
          ],
        },
      ]}
    />
  ),
};
