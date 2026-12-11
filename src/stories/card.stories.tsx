import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../primitives/button";
import {
  Card,
  CardBody,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../primitives/card";

const meta = {
  title: "Primitives/Card",
  component: Card,
  tags: ["autodocs"],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Create link</CardTitle>
        <CardDescription>Add a new go-link to your namespace.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm">Card content goes here.</p>
      </CardContent>
      <CardFooter>
        <Button>Save</Button>
      </CardFooter>
    </Card>
  ),
};

export const Plain: Story = {
  render: () => (
    <Card className="w-96">
      <CardBody>
        <p className="text-sm">
          A bare card with full padding — no header/footer structure.
        </p>
      </CardBody>
    </Card>
  ),
};

export const PlainPaddingOptions: Story = {
  render: () => (
    <div className="grid w-96 gap-4">
      <Card>
        <CardBody padding="compact">Compact body</CardBody>
      </Card>
      <Card>
        <CardBody>Default body</CardBody>
      </Card>
      <Card>
        <CardBody padding="relaxed">Relaxed body</CardBody>
      </Card>
    </div>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Card className="w-64">
      <CardHeader>
        <CardTitle>
          an-extremely-long-unbroken-organization-name-that-must-wrap
        </CardTitle>
        <CardDescription>
          https://example.com/a-very-long-unbroken-destination-segment-that-must-stay-contained
        </CardDescription>
      </CardHeader>
    </Card>
  ),
};
