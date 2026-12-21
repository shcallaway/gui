import type { Meta, StoryObj } from "@storybook/react-vite";

import { AuthCard, AuthDivider, AuthHeader, AuthScreen } from "../layouts/auth";
import { Field } from "../components/field";
import { Button } from "../primitives/button";
import { Input } from "../primitives/input";
import { phone390 } from "./_helpers";

/**
 * The auth template (shadcn's login block): a centred card on the page
 * background, no app shell. `AuthCard`, `AuthHeader` and `AuthDivider` are
 * its parts.
 */
const meta = {
  title: "Layouts/AuthScreen",
  component: AuthScreen,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AuthScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SignIn: Story = {
  args: { title: "Sign in", description: "Use your account to continue." },
  render: (args) => (
    <AuthScreen {...args}>
      <div className="flex flex-col gap-4">
        <Button>Continue with example.com</Button>
        <AuthDivider />
        <Field label="Email">
          <Input type="email" placeholder="you@example.com" />
        </Field>
        <Button variant="outline">Email me a link</Button>
      </div>
    </AuthScreen>
  ),
};

export const Mobile390: Story = { ...phone390, ...SignIn };

export const Parts: Story = {
  args: { title: "Parts" },
  render: () => (
    <main className="flex min-h-svh items-center justify-center p-4">
      <AuthCard>
        <AuthHeader>Header</AuthHeader>
        <AuthDivider />
      </AuthCard>
    </main>
  ),
};
