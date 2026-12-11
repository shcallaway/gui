import type { Meta, StoryObj } from "@storybook/react-vite";

import { tokens } from "../tokens";
import { Page, Section, TypeRow } from "./_specimens";

const meta = {
  title: "Foundations/Typography",
  tags: ["autodocs"],
  parameters: {
    previewTabs: { canvas: { hidden: true } },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Semantic type roles. Inter runs with cv01/ss03 everywhere; tracking tightens
 * as size grows and relaxes to normal at body sizes. Weights stay in the
 * 400 / 500 / 600 band — never 700.
 */
const ROLES: {
  role: string;
  spec: string;
  className: string;
  sample?: string;
}[] = [
  {
    role: "Display",
    spec: "32 / 36 · 600 · -0.022em",
    className: "text-[32px] leading-9 font-semibold tracking-[-0.022em]",
    sample: "Ship durable context",
  },
  {
    role: "Page title",
    spec: "24 / 32 · 600 · -0.018em",
    className: "text-2xl font-semibold tracking-[-0.018em]",
    sample: "Workspace overview",
  },
  {
    role: "Section title",
    spec: "18 / 28 · 600 · -0.012em",
    className: "text-lg font-semibold tracking-[-0.012em]",
    sample: "Recent memories",
  },
  {
    role: "Card title",
    spec: "15 / 22 · 600 · -0.01em",
    className: "text-ui-lg leading-[22px] font-semibold tracking-[-0.01em]",
    sample: "Deployment conventions",
  },
  {
    role: "Body",
    spec: "14 / 20 · 400",
    className: "text-sm",
    sample: "The quick brown fox jumps over the lazy dog.",
  },
  {
    role: "UI / nav",
    spec: "13 / 20 · 500",
    className: "text-ui font-medium",
    sample: "Overview  Inbox  Memories  Settings",
  },
  {
    role: "Caption",
    spec: "12 / 16 · 400 · muted",
    className: "text-xs text-muted-foreground",
    sample: "Updated 2 minutes ago by Jordan",
  },
  {
    role: "Section label",
    spec: "11 / 16 · 500 · +0.08em · upper",
    className:
      "text-2xs leading-4 font-medium uppercase tracking-[0.08em] text-muted-foreground",
    sample: "Workspace",
  },
  {
    role: "Numeric",
    spec: "24 / 32 · 600 · tabular",
    className: "text-2xl font-semibold tabular-nums tracking-[-0.02em]",
    sample: "1,284  98.7%  $12,040",
  },
  {
    role: "Mono",
    spec: "13 / 20 · JetBrains Mono",
    className: "font-mono text-ui",
    sample: "bun add @shcallaway/gui",
  },
];

const WEIGHTS = [
  { label: "400 Regular", className: "font-normal" },
  { label: "500 Medium", className: "font-medium" },
  { label: "600 Semibold", className: "font-semibold" },
];

/** What each duration is for. The values come from theme.css via tokens.ts. */
const MOTION_USE: Record<string, string> = {
  fast: "micro-interactions (hover, focus, selection)",
  normal: "standard transitions",
  slow: "entrances and exits",
};
const EASE_USE: Record<string, string> = {
  standard: "default curve",
  emphasized: "decelerate for entering elements",
};

const MOTION = [
  ...Object.entries(tokens.duration).map(([name, value]) => ({
    token: `duration-${name}`,
    value,
    detail: MOTION_USE[name] ?? "",
  })),
  ...Object.entries(tokens.easing).map(([name, value]) => ({
    token: `ease-${name}`,
    value,
    detail: EASE_USE[name] ?? "",
  })),
];

/** Tailwind's own steps (documented here) and the roles theme.css adds. */
const SIZES: [string, string][] = [
  ["text-2xl", "24px / 32px"],
  ["text-xl", "20px / 28px"],
  ["text-lg", "18px / 28px"],
  ["text-base", "16px / 24px"],
  ["text-ui-lg", `${tokens.fontSizePx["ui-lg"]}px · titles`],
  ["text-sm", "14px / 20px · body"],
  ["text-ui", `${tokens.fontSizePx.ui}px · dense UI`],
  ["text-xs", "12px / 16px"],
  ["text-2xs", `${tokens.fontSizePx["2xs"]}px · section labels, keycaps`],
];

export const Typography: Story = {
  render: () => (
    <Page
      title="Typography"
      intro="Inter Variable (with cv01 + ss03 alternates) for UI and JetBrains Mono for code. The body is 14px; dense UI runs at 13px medium. Headings tighten their tracking as they grow; numbers are always tabular."
    >
      <Section title="Type scale" count={ROLES.length}>
        <div className="divide-y divide-border-subtle border-y border-border-subtle">
          {ROLES.map((r) => (
            <div
              key={r.role}
              className="grid grid-cols-[10rem_minmax(0,1fr)] items-baseline gap-6 py-3.5"
            >
              <div>
                <div className="text-ui font-medium text-foreground">
                  {r.role}
                </div>
                <div className="text-xs text-muted-foreground tabular-nums">
                  {r.spec}
                </div>
              </div>
              <div className={`min-w-0 truncate ${r.className}`}>
                {r.sample}
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Weights" count={WEIGHTS.length}>
        <div className="flex flex-wrap gap-x-10 gap-y-3 text-xl">
          {WEIGHTS.map((w) => (
            <div key={w.label} className={w.className}>
              {w.label}
            </div>
          ))}
        </div>
      </Section>
      <Section title="Sizes" count={SIZES.length}>
        <div>
          {SIZES.map(([label, detail]) => (
            <TypeRow
              key={label}
              label={label}
              detail={detail}
              className={label}
            />
          ))}
        </div>
      </Section>
      <Section title="Motion" count={MOTION.length}>
        <div className="divide-y divide-border-subtle">
          {MOTION.map((m) => (
            <div key={m.token} className="flex items-baseline gap-6 py-2.5">
              <div className="w-40 shrink-0 font-mono text-ui text-foreground">
                {m.token}
              </div>
              <div className="w-64 shrink-0 font-mono text-xs text-muted-foreground">
                {m.value}
              </div>
              <div className="text-ui text-muted-foreground">{m.detail}</div>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  ),
};
