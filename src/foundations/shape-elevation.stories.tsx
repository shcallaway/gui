import type { Meta, StoryObj } from "@storybook/react-vite";

import { Page, RadiusSpecimen, Section, ShadowSpecimen } from "./_specimens";

const meta = {
  title: "Foundations/Shape & Elevation",
  tags: ["autodocs"],
  parameters: {
    previewTabs: { canvas: { hidden: true } },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

// Radius scale derived from the single `--radius` base (0.5rem) in theme.css.
const RADII: { label: string; className: string }[] = [
  { label: "rounded-sm · --radius − 4px · 4px", className: "rounded-sm" },
  { label: "rounded-md · --radius − 2px · 6px", className: "rounded-md" },
  { label: "rounded-lg · --radius · 8px", className: "rounded-lg" },
  { label: "rounded-xl · --radius + 4px · 12px", className: "rounded-xl" },
  { label: "rounded-full", className: "rounded-full" },
];

// Semantic shadow tokens defined in theme.css and consumed by components.
const SHADOWS: { label: string; className: string }[] = [
  {
    label: "shadow-raised · form controls (Input, Select, Checkbox)",
    className: "shadow-raised",
  },
  {
    label: "shadow-floating · menus and popovers (DropdownMenu)",
    className: "shadow-floating",
  },
  {
    label: "shadow-overlay · dialogs and sheets (Sheet, Dialog)",
    className: "shadow-overlay",
  },
];

export const ShapeAndElevation: Story = {
  render: () => (
    <Page
      title="Shape & Elevation"
      intro="Corner radii scale from a single --radius base (0.5rem); Tailwind derives sm/md/lg/xl from it. Elevation uses three semantic tokens — raised/floating/overlay — defined in theme.css and dark-mode-aware."
    >
      <Section title="Radius" count={RADII.length}>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
          {RADII.map((r) => (
            <RadiusSpecimen key={r.className} {...r} />
          ))}
        </div>
      </Section>
      <Section title="Elevation" count={SHADOWS.length}>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
          {SHADOWS.map((s) => (
            <ShadowSpecimen key={s.className} {...s} />
          ))}
        </div>
      </Section>
    </Page>
  ),
};
