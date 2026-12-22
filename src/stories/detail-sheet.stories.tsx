import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { DetailSheet } from "../components/detail-sheet";
import { Facts } from "../components/facts";
import { Alert, AlertDescription } from "../primitives/alert";
import { Button } from "../primitives/button";
import { noop } from "./_helpers";

const meta = {
  title: "Components/DetailSheet",
  component: DetailSheet,
  tags: ["autodocs"],
} satisfies Meta<typeof DetailSheet>;

export default meta;
type Story = StoryObj<typeof meta>;

function Body() {
  return (
    <>
      <Facts
        items={[
          { label: "Slug", value: "files", code: true },
          { label: "Endpoint", value: "https://files.example.com/mcp" },
          { label: "Authentication", value: "OAuth" },
        ]}
      />
      <Alert tone="danger">
        <AlertDescription>
          The server did not answer within 10 seconds.
        </AlertDescription>
      </Alert>
    </>
  );
}

function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        variant="outline"
        onClick={() => {
          setOpen(true);
        }}
      >
        Open sheet
      </Button>
      <DetailSheet
        open={open}
        onClose={() => {
          setOpen(false);
        }}
        title="Files"
        status="failing"
      >
        <Body />
      </DetailSheet>
    </>
  );
}

export const Default: Story = {
  args: { open: false, onClose: noop, title: "Files", children: null },
  render: () => <Demo />,
};

export const Open: Story = {
  args: {
    open: true,
    onClose: noop,
    title: "Files",
    status: "failing",
    children: <Body />,
  },
};
