import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlock } from "./components/code-block";
import { Kbd, KbdGroup } from "./primitives/kbd";

const meta = {
  title: "Introduction/Overview",
  // Rendered inside introduction.mdx, not as its own sidebar entry.
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

type Entry = { name: string; id: string; note: string };

const docs = (title: string) =>
  `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}--docs`;
// Storybook groups follow the source folders (see introduction.mdx).
const LAYER: Record<string, string> = {
  Button: "primitives",
  Input: "primitives",
  Select: "primitives",
  Textarea: "primitives",
  Checkbox: "primitives",
  ToggleGroup: "primitives",
  Field: "components",
  Table: "components",
  ListRow: "components",
  Badge: "primitives",
  StatusDot: "primitives",
  Avatar: "primitives",
  EmptyState: "compositions",
  DropdownMenu: "primitives",
  Tooltip: "primitives",
  Dialog: "primitives",
  Sheet: "primitives",
  Toast: "primitives",
  Alert: "primitives",
  AppShell: "layouts",
  Tabs: "primitives",
  PageHeader: "components",
  SectionLabel: "primitives",
  Card: "primitives",
};
const c = (name: string, note: string, title = name): Entry => ({
  name,
  note,
  id: docs(`${LAYER[name]}-${title}`),
});

const INDEX: { group: string; entries: Entry[] }[] = [
  {
    group: "Foundations",
    entries: [
      {
        name: "Color",
        note: "Semantic tokens, light + dark",
        id: "foundations-color--docs",
      },
      {
        name: "Typography",
        note: "System font stacks",
        id: "foundations-typography--docs",
      },
      {
        name: "Shape & Elevation",
        note: "Radii and shadow steps",
        id: "foundations-shape-elevation--docs",
      },
      {
        name: "Icons",
        note: "Curated lucide set",
        id: "foundations-icons--docs",
      },
    ],
  },
  {
    group: "Actions & inputs",
    entries: [
      c("Button", "Primary, ghost, outline, sizes"),
      c("Input", "Compact 32px fields"),
      c("Select", "Native select, quiet chevron"),
      c("Textarea", "Multi-line input"),
      c("Checkbox", "Incl. indeterminate"),
      c("ToggleGroup", "Segmented control"),
      c("Field", "Label, hint and error wiring"),
    ],
  },
  {
    group: "Data display",
    entries: [
      c("Table", "Dense rows, sort, selection, sticky"),
      c("ListRow", "Linear-style list rows"),
      c("Badge", "Pills with status dots"),
      c("StatusDot", "Inline state"),
      c("Avatar", "Initials and images"),
      c("EmptyState", "Zero-data screens"),
    ],
  },
  {
    group: "Overlays & feedback",
    entries: [
      c("DropdownMenu", "Menus with shortcut chips"),
      c("Tooltip", "Labels with shortcuts"),
      c("Dialog", "Modal surfaces"),
      c("Sheet", "Side panels"),
      c("Toast", "Transient notifications"),
      c("Alert", "Inline callouts"),
    ],
  },
  {
    group: "Navigation & layout",
    entries: [
      c("AppShell", "Sidebar shell, breadcrumb, account menu"),
      c("Tabs", "Underline and pill tabs"),
      c("PageHeader", "Titles and actions"),
      c("SectionLabel", "Uppercase group headers"),
      c("Card", "Bordered containers"),
      {
        name: "Application layouts",
        note: "Shells and page frames",
        id: "layouts-application-layouts--docs",
      },
    ],
  },
];

export const Overview: Story = {
  render: () => (
    <div className="bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-8 pt-16 pb-20">
        <p className="font-mono text-xs text-muted-foreground">
          @shcallaway/gui
        </p>
        <h1 className="mt-4 max-w-2xl text-[44px] leading-[1.05] font-semibold tracking-[-0.03em]">
          Dense, dark-first components for web apps.
        </h1>
        <p className="mt-4 max-w-xl text-ui-lg leading-relaxed text-muted-foreground">
          React + Tailwind v4 primitives on Radix, tuned for crisp
          information-dense interfaces: hairline borders, a single indigo
          accent, 32px controls and keyboard-first overlays. Every story here
          renders in both themes — flip it from the toolbar.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-ui text-muted-foreground">
          <span className="flex items-center gap-2">
            Search stories
            <KbdGroup>
              <Kbd>/</Kbd>
            </KbdGroup>
          </span>
          <span className="flex items-center gap-2">
            Toggle sidebar
            <KbdGroup>
              <Kbd>⌥</Kbd>
              <Kbd>S</Kbd>
            </KbdGroup>
          </span>
        </div>
        <div className="mt-10 grid gap-3 md:grid-cols-2">
          <CodeBlock label="Install" value="bun add @shcallaway/gui" />
          <CodeBlock
            label="globals.css"
            value={
              '@import "tailwindcss";\n@import "@shcallaway/gui/theme.css";'
            }
          />
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {INDEX.map((section) => (
            <section
              key={section.group}
              aria-labelledby={`idx-${section.group}`}
            >
              <h2
                id={`idx-${section.group}`}
                className="border-b border-border pb-2 text-2xs font-medium tracking-[0.08em] text-muted-foreground uppercase"
              >
                {section.group}
              </h2>
              <ul className="mt-1">
                {section.entries.map((e) => (
                  <li key={e.id}>
                    <a
                      href={`/?path=/docs/${e.id}`}
                      target="_top"
                      className="group -mx-2 flex items-baseline justify-between gap-3 rounded-md px-2 py-1.5 transition-colors duration-fast hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="text-ui font-medium text-foreground">
                        {e.name}
                      </span>
                      <span className="truncate text-xs text-muted-foreground">
                        {e.note}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  ),
};
