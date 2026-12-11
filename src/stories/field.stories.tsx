import type { Meta, StoryObj } from "@storybook/react-vite";

import { Input } from "../primitives/input";
import { Field } from "../components/field";
import { FieldError } from "../components/field-error";

const meta = {
  title: "Components/Field",
  component: Field,
  tags: ["autodocs"],
  args: { children: <Input /> },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Field label="Email" className="w-72">
      <Input type="email" placeholder="you@example.com" />
    </Field>
  ),
};

export const WithHint: Story = {
  render: () => (
    <Field label="Slug" hint="Lowercase, no spaces." required className="w-72">
      <Input placeholder="my-project" />
    </Field>
  ),
};

export const WithError: Story = {
  render: () => (
    <Field label="Slug" error="That slug is already taken." className="w-72">
      <Input defaultValue="taken" />
    </Field>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Field label="Email" className="w-72">
      <Input disabled defaultValue="jordan@example.com" />
    </Field>
  ),
};

/** Standalone error text; renders nothing when empty. */
export const StandaloneError: Story = {
  render: () => (
    <div className="w-72 space-y-1">
      <Input aria-invalid defaultValue="taken" />
      <FieldError>That slug is already taken.</FieldError>
      <FieldError>{null}</FieldError>
    </div>
  ),
};
