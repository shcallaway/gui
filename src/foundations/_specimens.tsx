import * as React from "react";

import { Page as PageFrame } from "../layouts/page";
import { cn } from "../lib/utils";

/**
 * Shared render helpers for the Foundations doc pages. Not a `*.stories` file,
 * so the Storybook glob ignores it.
 */

/** Read a CSS custom property off the document root, live — re-reads whenever
 * the `.dark` class toggles so values track the theme switcher. */
export function useTokenValue(name: string): string {
  const [value, setValue] = React.useState("");
  React.useEffect(() => {
    const read = () =>
      setValue(
        getComputedStyle(document.documentElement)
          .getPropertyValue(name)
          .trim(),
      );
    read();
    const obs = new MutationObserver(read);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => obs.disconnect();
  }, [name]);
  return value;
}

export function Page({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <PageFrame
      archetype="container"
      className="max-w-4xl px-8 py-10 text-foreground"
    >
      <h1 className="mb-2 text-2xl font-semibold tracking-tight">{title}</h1>
      {intro ? (
        <p className="mb-8 max-w-2xl text-ui leading-relaxed text-muted-foreground">
          {intro}
        </p>
      ) : null}
      {children}
    </PageFrame>
  );
}

export function Section({
  title,
  count,
  children,
}: {
  title: string;
  count?: number;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <h2 className="mb-4 text-ui-lg font-semibold tracking-tight">
        {title}
        {count !== undefined ? (
          <span className="ml-2 font-mono text-xs font-normal text-faint">
            ({count})
          </span>
        ) : null}
      </h2>
      {children}
    </section>
  );
}

/** One color token: a swatch chip beside its name and live-resolved value. */
export function ColorRow({ token }: { token: string }) {
  const value = useTokenValue(token);
  return (
    <div className="flex items-center gap-4 rounded-lg border border-border p-3">
      <div
        className="size-10 shrink-0 rounded-md border border-border"
        style={{ background: `var(${token})` }}
      />
      <div className="min-w-0">
        <div className="font-mono text-ui text-foreground">{token}</div>
        <div className="truncate font-mono text-xs text-muted-foreground">
          {value || "—"}
        </div>
      </div>
    </div>
  );
}

/** A rounded box demonstrating a radius token, with its name + resolved size. */
export function RadiusSpecimen({
  label,
  className,
}: {
  label: string;
  className: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className={cn("h-20 border border-border bg-muted", className)} />
      <div className="font-mono text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

/** A card demonstrating a shadow/elevation step. */
export function ShadowSpecimen({
  label,
  className,
}: {
  label: string;
  className: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className={cn("h-20 rounded-lg bg-card", className)} />
      <div className="font-mono text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

/** One row of the type scale: the token/size on the left, a specimen line. */
export function TypeRow({
  label,
  detail,
  className,
}: {
  label: string;
  detail: string;
  className: string;
}) {
  return (
    <div className="flex items-baseline gap-6 border-b border-border py-4">
      <div className="w-28 shrink-0">
        <div className="font-mono text-ui text-foreground">{label}</div>
        <div className="font-mono text-xs text-muted-foreground">{detail}</div>
      </div>
      <div className={cn("min-w-0 truncate", className)}>
        The quick brown fox jumps over the lazy dog
      </div>
    </div>
  );
}

/** A tile in the icon grid: the icon over the name code imports. */
export function IconTile({
  name,
  children,
}: {
  name: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-border p-5 text-muted-foreground">
      <div className="[&_svg]:size-6">{children}</div>
      <div className="font-mono text-xs text-foreground">{name}</div>
    </div>
  );
}
