import type { Meta, StoryObj } from "@storybook/react-vite";

import { Field } from "../components/field";
import { SettingsSection } from "../compositions/settings-section";
import { Alert, AlertDescription } from "../primitives/alert";
import { Button } from "../primitives/button";
import { Card, CardBody } from "../primitives/card";
import { Input } from "../primitives/input";
import { phone390 } from "./_helpers";

const meta = {
  title: "Compositions/SettingsSection",
  component: SettingsSection,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
} satisfies Meta<typeof SettingsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

const form = (
  <Card>
    <CardBody className="space-y-4">
      <Field label="Display name">
        <Input defaultValue="Jordan Lee" />
      </Field>
      <div>
        <Button>Save</Button>
      </div>
    </CardBody>
  </Card>
);

export const Default: Story = {
  args: {
    title: "Profile",
    description: "How you appear to people you share files with.",
    children: form,
  },
};

export const Empty: Story = { args: { title: "Profile", children: form } };

export const LongText: Story = {
  args: {
    title:
      "a-deliberately-long-unbroken-section-title-that-must-wrap-inside-its-column",
    description:
      "A long description that keeps going well past one line, with a-very-long-unbroken-token-that-has-no-spaces-at-all-and-must-break.",
    children: form,
  },
};

export const ErrorState: Story = {
  args: {
    title: "Profile",
    description: "How you appear to people you share files with.",
    children: (
      <Alert tone="danger">
        <AlertDescription>Your profile could not be saved.</AlertDescription>
      </Alert>
    ),
  },
};

export const Mobile390: Story = { ...phone390, ...Default };
