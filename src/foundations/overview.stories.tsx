import type { Meta, StoryObj } from "@storybook/react-vite";

import { Page } from "./_specimens";

const meta = {
  title: "Foundations/Overview",
  tags: ["autodocs"],
  parameters: {
    previewTabs: { canvas: { hidden: true } },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  render: () => (
    <Page
      title="Foundations"
      intro="The tokens and primitives everything in @shcallaway/gui is built from, rendered live from the same theme.css the components ship with. Flip the Dark toggle in the toolbar — every page tracks it."
    >
      <ul className="flex flex-col gap-3 text-ui leading-relaxed">
        <li>
          <strong className="text-foreground">Icons</strong>
          <span className="text-muted-foreground">
            {" "}
            — the curated lucide set, imported from{" "}
            <code className="font-mono">@shcallaway/gui/icons</code>.
          </span>
        </li>
        <li>
          <strong className="text-foreground">Color</strong>
          <span className="text-muted-foreground">
            {" "}
            — the semantic palette in oklch, with live values per theme.
          </span>
        </li>
        <li>
          <strong className="text-foreground">Shape &amp; Elevation</strong>
          <span className="text-muted-foreground">
            {" "}
            — the radius scale off a single base, and the shadow steps.
          </span>
        </li>
        <li>
          <strong className="text-foreground">Typography</strong>
          <span className="text-muted-foreground">
            {" "}
            — Inter Variable and JetBrains Mono, and the type scale.
          </span>
        </li>
      </ul>
    </Page>
  ),
};
