import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  BreadcrumbCurrent,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
  Breadcrumbs,
} from "../primitives/breadcrumbs";

/** A trail to the current page. `AppShell` renders one in its header from its `breadcrumb` prop. */
const meta = {
  title: "Primitives/Breadcrumbs",
  component: Breadcrumbs,
  tags: ["autodocs"],
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Breadcrumbs>
      <BreadcrumbList>
        <BreadcrumbItem>
          <a href="#home">Approvals</a>
          <BreadcrumbSeparator />
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbCurrent>Send email</BreadcrumbCurrent>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumbs>
  ),
};
