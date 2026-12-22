import type { Meta, StoryObj } from "@storybook/react-vite";

import { Field } from "../components/field";
import { Button } from "../primitives/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../primitives/card";
import { Checkbox } from "../primitives/checkbox";
import { Input } from "../primitives/input";
import { Label } from "../primitives/label";
import { Select } from "../primitives/select";
import { Separator } from "../primitives/separator";
import { Textarea } from "../primitives/textarea";

const meta = {
  title: "Compositions/Forms",
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function SettingRow({
  id,
  title,
  hint,
  defaultChecked = false,
}: {
  id: string;
  title: string;
  hint: string;
  defaultChecked?: boolean | undefined;
}) {
  return (
    <div className="flex items-center justify-between gap-6 py-2.5">
      <Label htmlFor={id} className="grid gap-0.5">
        <span className="text-foreground">{title}</span>
        <span className="text-xs font-normal">{hint}</span>
      </Label>
      <Checkbox id={id} defaultChecked={defaultChecked} />
    </div>
  );
}

/** Every form control at the same 32px height and indigo focus ring. */
export const Settings: Story = {
  render: () => (
    <Card className="w-[min(92vw,560px)] p-5">
      <CardHeader className="mb-4 p-0 sm:p-0">
        <CardTitle>Project settings</CardTitle>
        <CardDescription>
          Inputs, select, textarea and checkboxes together.
        </CardDescription>
      </CardHeader>
      <div className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name">
            <Input defaultValue="Hermes" />
          </Field>
          <Field label="Team">
            <Select defaultValue="eng">
              <option value="eng">Engineering</option>
              <option value="design">Design</option>
              <option value="ops">Operations</option>
            </Select>
          </Field>
        </div>
        <Field label="Description" hint="Shown on the project overview.">
          <Textarea
            rows={3}
            defaultValue="Personal agent runtime and component library consumers."
          />
        </Field>
        <Field label="Slug" error="Slug is already taken.">
          <Input defaultValue="hermes" />
        </Field>
        <Separator />
        <div className="-my-1 divide-y divide-border-subtle">
          <SettingRow
            id="f-digest"
            title="Weekly digest"
            hint="Summary of activity every Monday"
            defaultChecked
          />
          <SettingRow
            id="f-public"
            title="Public roadmap"
            hint="Anyone with the link can view"
          />
        </div>
        <Separator />
        <div className="flex items-center gap-2">
          <Checkbox id="f-agree" defaultChecked />
          <Label htmlFor="f-agree" className="text-foreground">
            Notify watchers about this change
          </Label>
        </div>
      </div>
      <div className="mt-5 flex justify-end gap-2">
        <Button variant="outline">Cancel</Button>
        <Button>Save changes</Button>
      </div>
    </Card>
  ),
};
