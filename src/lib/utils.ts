import { clsx, type ClassValue } from "clsx";
import type * as React from "react";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * twMerge only treats `text-<name>` as a font size for Tailwind's own steps;
 * any other name is read as a text colour, so `text-ui` would silently
 * replace (or be replaced by) `text-foreground`. Teach it the roles that
 * theme.css adds to the type, duration and easing scales.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["2xs", "ui", "ui-lg"] }],
      duration: [{ duration: ["fast", "normal", "slow"] }],
      ease: [{ ease: ["standard", "emphasized"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown
  ? Omit<T, K>
  : never;

/** Props of an element or component minus `className` and `style`: gui parts cannot be restyled. */
export type PlainProps<T extends React.ElementType> = DistributiveOmit<
  React.ComponentProps<T>,
  "className" | "style"
>;
export type PlainPropsWithoutRef<T extends React.ElementType> =
  DistributiveOmit<React.ComponentPropsWithoutRef<T>, "className" | "style">;
