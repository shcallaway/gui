import type { PlainProps } from "../lib/utils";
import * as React from "react";

import { cn } from "../lib/utils";

/**
 * Keyboard-shortcut chip. Renders a semantic `<kbd>`; nest several inside a
 * `KbdGroup` for chords (e.g. ⌘ K).
 */
const Kbd = React.forwardRef<HTMLElement, PlainProps<"kbd">>(
  (props, ref) => (
    <kbd
      ref={ref}
      className={cn(
        "inline-flex h-5 min-w-5 shrink-0 select-none items-center justify-center rounded-[4px] border border-border bg-muted px-1 font-sans text-2xs leading-none font-medium text-faint shadow-[inset_0_-1px_0_0_var(--border)]",
      )}
      {...props}
    />
  ),
);
Kbd.displayName = "Kbd";

const KbdGroup = React.forwardRef<
  HTMLSpanElement,
  PlainProps<"span">
>((props, ref) => (
  <span
    ref={ref}
    className={cn("inline-flex shrink-0 items-center gap-0.5")}
    {...props}
  />
));
KbdGroup.displayName = "KbdGroup";

export { Kbd, KbdGroup };
