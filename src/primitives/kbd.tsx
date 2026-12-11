import * as React from "react";

import { cn } from "../lib/utils";

/**
 * Keyboard-shortcut chip. Renders a semantic `<kbd>`; nest several inside a
 * `KbdGroup` for chords (e.g. ⌘ K).
 */
const Kbd = React.forwardRef<HTMLElement, React.ComponentProps<"kbd">>(
  ({ className, ...props }, ref) => (
    <kbd
      ref={ref}
      className={cn(
        "inline-flex h-5 min-w-5 shrink-0 select-none items-center justify-center rounded-[4px] border border-border bg-muted px-1 font-sans text-2xs leading-none font-medium text-faint shadow-[inset_0_-1px_0_0_var(--border)]",
        className,
      )}
      {...props}
    />
  ),
);
Kbd.displayName = "Kbd";

const KbdGroup = React.forwardRef<
  HTMLSpanElement,
  React.ComponentProps<"span">
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    className={cn("inline-flex shrink-0 items-center gap-0.5", className)}
    {...props}
  />
));
KbdGroup.displayName = "KbdGroup";

export { Kbd, KbdGroup };
