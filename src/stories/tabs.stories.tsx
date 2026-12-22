import type { Meta, StoryObj } from "@storybook/react-vite";
import { Activity, Code2, Settings } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "../primitives/tabs";

const meta = {
  title: "Primitives/Tabs",
  component: Tabs,
  tags: ["autodocs"],
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-[420px] space-y-8">
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="billing" disabled>
            Billing
          </TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          Arrow keys move between tabs; the selected tab lifts onto a raised
          surface.
        </TabsContent>
        <TabsContent value="activity">Recent activity.</TabsContent>
        <TabsContent value="settings">Workspace settings.</TabsContent>
      </Tabs>
      <Tabs defaultValue="code">
        <TabsList>
          <TabsTrigger value="activity">
            <Activity aria-hidden="true" />
            Activity
          </TabsTrigger>
          <TabsTrigger value="code">
            <Code2 aria-hidden="true" />
            Code
          </TabsTrigger>
          <TabsTrigger value="settings">
            <Settings aria-hidden="true" />
            Settings
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  ),
};

export const FullWidth: Story = {
  render: () => (
    <Tabs defaultValue="week" className="w-80">
      <TabsList>
        <TabsTrigger value="day">Day</TabsTrigger>
        <TabsTrigger value="week">Week</TabsTrigger>
        <TabsTrigger value="month">Month</TabsTrigger>
      </TabsList>
    </Tabs>
  ),
};
