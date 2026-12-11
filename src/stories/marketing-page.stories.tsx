import type { Meta, StoryObj } from "@storybook/react-vite";

import { PageSection } from "../compositions/page-section";
import { SectionHeader } from "../compositions/section-header";
import { MarketingPage } from "../layouts/marketing-page";
import { Alert, AlertDescription } from "../primitives/alert";
import { Button } from "../primitives/button";
import { Card, CardBody } from "../primitives/card";
import { phone390 } from "./_helpers";

/**
 * The marketing page template: an optional hero, then sections. With no hero
 * props it is the `marketing` archetype of `Page`, unchanged.
 */
const meta = {
  title: "Layouts/MarketingPage",
  component: MarketingPage,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof MarketingPage>;

export default meta;
type Story = StoryObj<typeof meta>;

const sections = (
  <PageSection>
    <SectionHeader
      title="Distribute anything"
      description="Public catalog, protected links."
    />
    <Card>
      <CardBody>Section content goes here.</CardBody>
    </Card>
  </PageSection>
);

export const Default: Story = {
  args: {
    eyebrow: "Releases",
    title: "Ship a download in one command",
    description:
      "Distro hosts your releases behind a public catalog and protected links.",
    actions: (
      <>
        <Button>Get started</Button>
        <Button variant="outline">Read the docs</Button>
      </>
    ),
    children: sections,
  },
};

/** No hero props: renders exactly the `marketing` archetype of `Page`. */
export const Empty: Story = { args: { children: sections } };

export const LongText: Story = {
  args: {
    eyebrow:
      "A-deliberately-long-unbroken-eyebrow-that-must-wrap-inside-the-column",
    title:
      "a-deliberately-long-unbroken-hero-title-that-must-wrap-inside-the-column-without-overflow",
    description:
      "A long description that keeps going well past one line, with a-very-long-unbroken-token-that-has-no-spaces-at-all-and-must-break.",
    actions: <Button>An action with a long label</Button>,
    children: sections,
  },
};

export const ErrorState: Story = {
  args: {
    title: "Ship a download in one command",
    children: (
      <Alert tone="danger">
        <AlertDescription>The catalog did not load.</AlertDescription>
      </Alert>
    ),
  },
};

export const Mobile390: Story = { ...phone390, ...Default };
