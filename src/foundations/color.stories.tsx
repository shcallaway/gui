import type { Meta, StoryObj } from "@storybook/react-vite";

import { tokens } from "../tokens";
import { ColorRow, Page, Section } from "./_specimens";

const meta = {
  title: "Foundations/Color",
  tags: ["autodocs"],
  parameters: {
    previewTabs: { canvas: { hidden: true } },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const GROUPS: { title: string; tokens: string[] }[] = [
  {
    title: "Surfaces",
    tokens: [
      "--background",
      "--card",
      "--popover",
      "--secondary",
      "--muted",
      "--accent",
    ],
  },
  {
    title: "Content",
    tokens: [
      "--foreground",
      "--muted-foreground",
      "--faint",
      "--card-foreground",
      "--popover-foreground",
      "--primary-foreground",
      "--secondary-foreground",
      "--accent-foreground",
      "--destructive-foreground",
      "--success-foreground",
      "--warning-foreground",
      "--info-foreground",
    ],
  },
  {
    title: "Semantic",
    tokens: ["--primary", "--destructive", "--success", "--warning", "--info"],
  },
  {
    title: "Lines",
    tokens: ["--border", "--input", "--ring"],
  },
];

/** The semantic ladder, grouped by prefix. Names come from tokens.ts, which is generated from theme.css. */
const LADDER = Object.entries(
  Object.keys(tokens.semantic).reduce<Record<string, string[]>>((acc, name) => {
    const group = name.split("-")[0] ?? name;
    acc[group] = [...(acc[group] ?? []), `--${name}`];
    return acc;
  }, {}),
);

export const Palette: Story = {
  render: () => (
    <Page
      title="Color"
      intro="The live palette. Every token is defined in oklch in theme.css and flips between light and dark — use the theme toggle in the toolbar and watch the resolved values change. With no `.dark` or `.light` class the page follows the system setting. The ladder sections at the bottom are the stable names (`--surface-default`, `--text-muted`, `--status-success`, `--focus-ring`); they alias the tokens above and are exported from `@shcallaway/gui/tokens`."
    >
      {GROUPS.map((g) => (
        <Section key={g.title} title={g.title} count={g.tokens.length}>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {g.tokens.map((t) => (
              <ColorRow key={t} token={t} />
            ))}
          </div>
        </Section>
      ))}
      {LADDER.map(([group, names]) => (
        <Section key={group} title={`Ladder: ${group}`} count={names.length}>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {names.map((t) => (
              <ColorRow key={t} token={t} />
            ))}
          </div>
        </Section>
      ))}
    </Page>
  ),
};
