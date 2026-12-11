import type { Meta, StoryObj } from "@storybook/react-vite";

import { AuthStatus } from "../layouts/auth";
import {
  AppFooter,
  CompactContent,
  FormGrid,
  FormGridActions,
  FormGridItem,
  Toolbar,
} from "../layouts/layout";
import { Button } from "../primitives/button";
import { Input } from "../primitives/input";
import { Field } from "../components/field";
import { phone390 } from "./_helpers";

const meta = {
  title: "Layouts/Parts",
  parameters: { layout: "padded" },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Footer: Story = {
  render: () => <AppFooter>© 2026 Example · Terms · Privacy</AppFooter>,
};

export const FooterMobile390: Story = { ...phone390, ...Footer };

export const ToolbarDefault: Story = {
  render: () => (
    <Toolbar>
      <span className="text-ui font-medium">Memories</span>
      <Button size="sm">New</Button>
    </Toolbar>
  ),
};

export const ToolbarLongText: Story = {
  ...phone390,
  render: () => (
    <Toolbar>
      <span className="text-ui font-medium">
        a-deliberately-long-unbroken-toolbar-title-that-must-wrap-inside-the-row
      </span>
      <Button size="sm">New</Button>
    </Toolbar>
  ),
};

export const CompactInset: Story = {
  render: () => (
    <CompactContent className="text-ui text-muted-foreground">
      Nothing here yet.
    </CompactContent>
  ),
};

export const FormActions: Story = {
  render: () => (
    <FormGrid>
      <FormGridItem>
        <Field label="Name">
          <Input />
        </Field>
      </FormGridItem>
      <FormGridActions alignFrom="sm">
        <Button>Save</Button>
        <Button variant="ghost">Cancel</Button>
      </FormGridActions>
    </FormGrid>
  ),
};

export const AuthStatusSuccess: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <AuthStatus
      title="You're signed in"
      description="You can close this window."
      actions={<Button>Continue</Button>}
    />
  ),
};

export const AuthStatusError: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <AuthStatus
      title="Link expired"
      description="Request a new sign-in link and try again."
      actions={<Button>Send a new link</Button>}
    />
  ),
};
