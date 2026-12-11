import type { Meta, StoryObj } from "@storybook/react-vite";

import { Field } from "../components/field";
import { SettingsSection } from "../compositions/settings-section";
import { AppFrame } from "../layouts/app-frame";
import { AppPage } from "../layouts/app-page";
import { Button } from "../primitives/button";
import { Card, CardBody } from "../primitives/card";
import { Input } from "../primitives/input";
import { phone390 } from "./_helpers";

/**
 * The signed-in page template: breadcrumb, title block with actions, tabs,
 * then the body. With no header props it is the plain `app` archetype.
 */
const meta = {
  title: "Layouts/AppPage",
  component: AppPage,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AppPage>;

export default meta;
type Story = StoryObj<typeof meta>;

const crumbs = [{ label: "Settings", href: "#settings" }, { label: "Profile" }];

const body = (
  <>
    <SettingsSection
      title="Profile"
      description="How you appear to people you share files with."
    >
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
    </SettingsSection>
    <SettingsSection title="Notifications">
      <Card>
        <CardBody>Email me when someone opens a shared file.</CardBody>
      </Card>
    </SettingsSection>
  </>
);

export const Default: Story = {
  args: {
    breadcrumbs: crumbs,
    title: "Profile",
    description: "Your name and notification preferences.",
    actions: <Button variant="outline">Sign out everywhere</Button>,
    rhythm: "relaxed",
    children: body,
  },
};

/** No header props: renders exactly the `app` archetype of `Page`. */
export const Empty: Story = {
  args: {
    children: (
      <Card>
        <CardBody>Content only</CardBody>
      </Card>
    ),
  },
};

/** `layout="full"` lifts the width cap; pair it with `AppFrame width="full"`. */
export const FullWidth: Story = {
  render: () => (
    <AppFrame brand="Session Tracker" width="full">
      <AppPage
        layout="full"
        title="Sessions"
        description="Every session this month."
      >
        <Card>
          <CardBody>The body runs the full width of the window.</CardBody>
        </Card>
      </AppPage>
    </AppFrame>
  ),
};

export const Loading: Story = {
  args: { breadcrumbs: crumbs, title: "Profile", status: "loading" },
};

export const ErrorState: Story = {
  args: {
    breadcrumbs: crumbs,
    title: "Profile",
    status: "error",
    error: "The profile service did not answer.",
    onRetry: () => {},
  },
};

export const LongText: Story = {
  args: {
    breadcrumbs: [
      { label: "An-organisation-with-a-very-long-unbroken-name", href: "#a" },
      { label: "A-section-with-an-equally-long-unbroken-name", href: "#b" },
      { label: "A-deliberately-long-unbroken-page-name-that-must-wrap" },
    ],
    title:
      "a-deliberately-long-unbroken-page-title-that-must-wrap-inside-the-column",
    description:
      "A long description that keeps going well past one line, with a-very-long-unbroken-token-that-has-no-spaces-at-all-and-must-break.",
    actions: <Button>An action with a long label</Button>,
    children: body,
  },
};

export const Mobile390: Story = { ...phone390, ...Default };
