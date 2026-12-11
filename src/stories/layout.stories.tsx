import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../primitives/button";
import { Field } from "../components/field";
import { Input } from "../primitives/input";
import { PageHeader } from "../components/page-header";
import { PageDescription, PageTitle } from "../primitives/typography";
import {
  CompactList,
  CompactToolbar,
  ControlGroup,
  FormGrid,
  FormGridItem,
} from "../layouts/layout";
import { Page } from "../layouts/page";

const meta = {
  title: "Layouts/Application layouts",
  component: Page,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Page>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ResponsivePageAndForm: Story = {
  render: () => (
    <Page>
      <PageHeader>
        <PageTitle>Links</PageTitle>
        <PageDescription>
          Page and form primitives collapse cleanly on narrow screens.
        </PageDescription>
      </PageHeader>
      <FormGrid>
        <FormGridItem span="compact">
          <Field label="Slug">
            <Input defaultValue="docs" />
          </Field>
        </FormGridItem>
        <FormGridItem span="wide">
          <Field label="Destination">
            <Input defaultValue="https://example.com/docs" />
          </Field>
        </FormGridItem>
        <FormGridItem>
          <Button>Save</Button>
        </FormGridItem>
      </FormGrid>
    </Page>
  ),
};

export const CompactPanel: Story = {
  render: () => (
    <div className="w-[400px] border border-border">
      <CompactToolbar>
        <strong>Panel</strong>
        <Button size="sm">New</Button>
      </CompactToolbar>
      <CompactList>
        {["One", "Two", "Three"].map((item) => (
          <li key={item} className="px-3 py-3">
            {item}
          </li>
        ))}
      </CompactList>
      <CompactToolbar edge="bottom">
        <PageDescription size="xs">Three items</PageDescription>
      </CompactToolbar>
    </div>
  ),
};

export const ConstrainedFieldAction: Story = {
  render: () => (
    <div className="grid gap-6">
      <div className="w-[280px] rounded-lg border p-4">
        <ControlGroup>
          <Input placeholder="Add repository/path alias" />
          <Button size="sm">Add</Button>
        </ControlGroup>
      </div>
      <div className="w-[640px] rounded-lg border p-4">
        <ControlGroup>
          <Input placeholder="Add repository/path alias" />
          <Button size="sm">Add</Button>
        </ControlGroup>
      </div>
    </div>
  ),
};
