import type { Meta, StoryObj } from "@storybook/react-vite";

import { DocsPage } from "../layouts/docs-page";
import { SiteFooter, SiteHeader, SitePage, SiteShell } from "../layouts/site";
import { Button } from "../primitives/button";

/**
 * The content-site frame (shadcn's marketing blocks): a plain header with a
 * few links and one action, one page column, a footer. For public sites and
 * blogs; apps use AppShell, never this.
 */
const meta = {
  title: "Layouts/SiteShell",
  component: SiteShell,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof SiteShell>;

export default meta;
type Story = StoryObj<typeof meta>;

const frame = {
  header: (
    <SiteHeader
      brand={<a href="#home">Example</a>}
      actions={<Button size="sm">Subscribe</Button>}
    >
      <a href="#blog">Blog</a>
      <a href="#projects">Projects</a>
      <a href="#about">About</a>
    </SiteHeader>
  ),
  footer: (
    <SiteFooter>
      <span>© 2026 Example</span>
      <a href="#rss">RSS</a>
    </SiteFooter>
  ),
};

export const Home: Story = {
  args: frame,
  render: (args) => (
    <SiteShell {...args}>
      <SitePage>
        <h1 className="text-4xl font-semibold tracking-tight">
          Notes on building small software
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Essays and projects, written by one person.
        </p>
      </SitePage>
    </SiteShell>
  ),
};

export const Article: Story = {
  args: frame,
  render: (args) => (
    <SiteShell {...args}>
      <DocsPage title="A post title" description="Published Nov 22, 2026">
        <p>Body copy in long-form prose.</p>
        <p>A second paragraph.</p>
      </DocsPage>
    </SiteShell>
  ),
};
