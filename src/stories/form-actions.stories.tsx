import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";

import { ChoiceGroup } from "../components/choice-group";
import { FormActions } from "../components/form-actions";
import { OverflowMenu } from "../components/overflow-menu";
import { Timestamp } from "../components/timestamp";
import { noop } from "./_helpers";

/**
 * The one form-actions slot (Primer: primary last). Same layout in pages,
 * sheets and dialogs; destructive actions go in the "…" menu and confirm.
 */
const meta = {
  title: "Components/FormActions",
  component: FormActions,
  tags: ["autodocs"],
  args: { submitLabel: "Save", onCancel: noop },
} satisfies Meta<typeof FormActions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SaveAndCancel: Story = {};

export const WithDangerMenu: Story = {
  args: {
    menuLabel: "this policy",
    menu: [
      {
        label: "Remove policy",
        onSelect: noop,
        confirm: {
          title: "Remove this policy?",
          description: "Calls it covered go back to the default.",
          confirmLabel: "Remove",
        },
      },
    ],
  },
};

export const ChoiceGroupExample: Story = {
  render: function Render() {
    const [value, setValue] = React.useState("manual");
    return (
      <div className="max-w-md space-y-4">
        <ChoiceGroup
          aria-label="Approval mode"
          value={value}
          onValueChange={setValue}
          options={[
            {
              value: "manual",
              label: "Manual",
              description: "You approve each request.",
            },
            {
              value: "ai",
              label: "AI review",
              description: "A model reviews first and asks you when unsure.",
            },
            {
              value: "all",
              label: "Everything on",
              description: "Approve everything until you turn it off.",
            },
          ]}
        />
        <FormActions submitLabel="Save" />
      </div>
    );
  },
};

export const TimestampExample: Story = {
  render: () => <Timestamp value="2026-12-22T16:28:00Z" />,
};

export const OverflowMenuExample: Story = {
  render: () => (
    <OverflowMenu
      label="this item"
      items={[{ label: "Archive", onSelect: noop }]}
    />
  ),
};
