import * as React from "react";

import { hasNode } from "../lib/present";
import type { Tone } from "../lib/tone";
import { cn } from "../lib/utils";

interface ProseProps extends React.ComponentProps<"div"> {
  /**
   * `default` is the compact documentation scale. `reading` is the scale for
   * notes and articles read at length (17/28 body, 40rem measure, filled
   * surfaces). Default `default`.
   */
  variant?: "default" | "reading";
}

/**
 * Typographic container for long-form content: headings, paragraphs, lists,
 * links, inline and block code, tables, quotes, callouts and steps. Put the
 * markup inside and it is styled by element, so rendered markdown or a CMS
 * body needs no classes. The look is `styles/prose.css`, the same file the
 * `/html` renderers inline, so a server-rendered docs page and this one match.
 */
const Prose = React.forwardRef<HTMLDivElement, ProseProps>(
  ({ variant = "default", className, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="prose"
      data-variant={variant === "reading" ? "reading" : undefined}
      className={cn("gui-prose", className)}
      {...props}
    />
  ),
);
Prose.displayName = "Prose";

interface ProseCalloutProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** Shared status tone. Default `neutral`. */
  tone?: Tone;
  /** Bold first line. */
  title?: React.ReactNode;
}

/**
 * A tinted block inside prose for guidance that must not be missed. Plain
 * and static: for a status that changes after an action use `Alert`.
 */
const ProseCallout = React.forwardRef<HTMLDivElement, ProseCalloutProps>(
  ({ tone = "neutral", title, className, children, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="callout"
      data-tone={tone}
      className={cn("gui-callout", className)}
      {...props}
    >
      {hasNode(title) ? (
        <strong data-slot="callout-title">{title}</strong>
      ) : null}
      {children}
    </div>
  ),
);
ProseCallout.displayName = "ProseCallout";

/** An ordered procedure with numbered markers. Children are `ProseStep`s. */
const ProseSteps = React.forwardRef<
  HTMLOListElement,
  React.ComponentProps<"ol">
>(({ className, ...props }, ref) => (
  <ol
    ref={ref}
    data-slot="steps"
    className={cn("gui-steps", className)}
    {...props}
  />
));
ProseSteps.displayName = "ProseSteps";

interface ProseStepProps extends Omit<React.ComponentProps<"li">, "title"> {
  title: React.ReactNode;
}

/** One step: a short title, then whatever explains it. */
const ProseStep = React.forwardRef<HTMLLIElement, ProseStepProps>(
  ({ title, children, ...props }, ref) => (
    <li ref={ref} data-slot="step" {...props}>
      <h3>{title}</h3>
      {children}
    </li>
  ),
);
ProseStep.displayName = "ProseStep";

export { Prose, ProseCallout, ProseStep, ProseSteps };
export type { ProseCalloutProps, ProseStepProps };
