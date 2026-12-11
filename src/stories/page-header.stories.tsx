import type { Meta, StoryObj } from "@storybook/react-vite";

import { Alert, AlertDescription } from "../primitives/alert";
import { Button } from "../primitives/button";
import { PageHeader } from "../components/page-header";
import { phone390 } from "./_helpers";

const meta = {
  title: "Components/PageHeader",
  component: PageHeader,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

const actions = (
  <>
    <Button variant="outline">Import</Button>
    <Button>New memory</Button>
  </>
);

export const Default: Story = {
  args: {
    title: "Memories",
    description: "Browse, filter, and manage everything you have saved.",
    actions,
  },
};

export const Empty: Story = { args: { title: "Memories" } };

export const LongText: Story = {
  args: {
    title:
      "a-deliberately-long-unbroken-memory-collection-name-that-must-wrap-inside-the-column",
    description:
      "A long description that keeps going well past one line so the header has to wrap it, with a-very-long-unbroken-token-that-has-no-spaces-at-all-and-must-break.",
    actions,
  },
};

export const ErrorState: Story = {
  render: () => (
    <div className="space-y-4">
      <PageHeader
        title="Memories"
        description="Browse, filter, and manage everything you have saved."
        actions={<Button variant="outline">Retry</Button>}
      />
      <Alert tone="danger">
        <AlertDescription>Could not load memories.</AlertDescription>
      </Alert>
    </div>
  ),
};

export const Mobile390: Story = { ...phone390, ...Default };

export const Composed: Story = {
  render: () => (
    <PageHeader actions={actions}>
      <h1 className="text-2xl font-semibold tracking-[-0.022em]">Composed</h1>
      <p className="text-sm text-muted-foreground">
        Children still work: title and description are shorthand for these.
      </p>
    </PageHeader>
  ),
};
