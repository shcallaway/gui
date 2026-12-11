import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../primitives/button";
import {
  AppHeader,
  AppHeaderBrand,
  AppHeaderLink,
} from "../layouts/app-header";

const meta = {
  title: "Layouts/AppHeader",
  component: AppHeader,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AppHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithNav: Story = {
  render: () => (
    <AppHeader
      brand={
        <span className="flex items-baseline gap-2">
          <AppHeaderBrand>Session Tracker</AppHeaderBrand>
          <span className="text-sm text-muted-foreground">
            Acme / Production
          </span>
        </span>
      }
      mobileNavTitle="Session Tracker"
      mobileNav={
        <div className="flex flex-col gap-1">
          <AppHeaderLink active>Board</AppHeaderLink>
          <AppHeaderLink>People</AppHeaderLink>
          <AppHeaderLink>Stats</AppHeaderLink>
          <AppHeaderLink>Settings</AppHeaderLink>
        </div>
      }
      right={
        <>
          <span className="text-sm text-muted-foreground">you@example.com</span>
          <Button variant="ghost" size="sm">
            Sign out
          </Button>
        </>
      }
    >
      <AppHeaderLink active>Board</AppHeaderLink>
      <AppHeaderLink>People</AppHeaderLink>
      <AppHeaderLink>Stats</AppHeaderLink>
      <AppHeaderLink disabled>Settings</AppHeaderLink>
    </AppHeader>
  ),
};

export const BrandOnly: Story = {
  render: () => (
    <AppHeader
      brand={
        <span className="font-mono text-base font-bold">
          w<span className="text-muted-foreground">/</span>
        </span>
      }
      right={
        <>
          <span className="text-sm text-muted-foreground">you@example.com</span>
          <Button variant="ghost" size="sm">
            Sign out
          </Button>
        </>
      }
    />
  ),
};
