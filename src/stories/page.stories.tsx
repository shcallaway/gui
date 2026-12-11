import type { Meta, StoryObj } from "@storybook/react-vite";

import { PageHeader } from "../components/page-header";
import { Page } from "../layouts/page";
import { Alert, AlertDescription } from "../primitives/alert";
import { Button } from "../primitives/button";
import { Card, CardBody } from "../primitives/card";
import { phone390 } from "./_helpers";

const meta = {
  title: "Layouts/Page",
  component: Page,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Page>;

export default meta;
type Story = StoryObj<typeof meta>;

const body = (
  <>
    <PageHeader
      title="Memories"
      description="Browse, filter, and manage everything you have saved."
      actions={<Button>New memory</Button>}
    />
    <Card>
      <CardBody>Page content sits in the stack below the header.</CardBody>
    </Card>
  </>
);

export const Default: Story = { args: { children: body } };

export const AppArchetype: Story = {
  args: { archetype: "app", layout: "canvas", children: body },
};

export const MarketingArchetype: Story = {
  args: { archetype: "marketing", children: body },
};

export const CenteredArchetype: Story = {
  args: {
    archetype: "centered",
    width: "md",
    children: (
      <Card>
        <CardBody>A narrow column for focused tasks.</CardBody>
      </Card>
    ),
  },
};

export const AuthArchetype: Story = {
  args: {
    archetype: "auth",
    children: (
      <Card className="w-full max-w-sm">
        <CardBody>The auth stage centres its card in the viewport.</CardBody>
      </Card>
    ),
  },
};

export const ContainerArchetype: Story = {
  args: { archetype: "container", children: body },
};

export const Empty: Story = { args: { children: null } };

export const LongText: Story = {
  args: {
    children: (
      <PageHeader
        title="a-deliberately-long-unbroken-page-title-that-must-wrap-inside-the-page-column-at-any-width"
        description="A long description that keeps going well past one line so the page has to wrap it."
        actions={<Button>New memory</Button>}
      />
    ),
  },
};

export const ErrorState: Story = {
  args: {
    children: (
      <>
        <PageHeader title="Memories" />
        <Alert tone="danger">
          <AlertDescription>Could not load memories.</AlertDescription>
        </Alert>
      </>
    ),
  },
};

export const Mobile390: Story = { ...phone390, args: { children: body } };

export const Rhythms: Story = {
  render: () => (
    <div className="space-y-6">
      {(["compact", "default", "relaxed"] as const).map((rhythm) => (
        <Page key={rhythm} rhythm={rhythm}>
          <Card>
            <CardBody>{rhythm}</CardBody>
          </Card>
          <Card>
            <CardBody>rhythm</CardBody>
          </Card>
        </Page>
      ))}
    </div>
  ),
};
