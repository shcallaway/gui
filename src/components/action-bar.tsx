import * as React from "react";

import type { PlainProps } from "../lib/utils";
import { cn } from "../lib/utils";

interface ActionBarProps extends PlainProps<"div"> {
  /**
   * Fix the bar to the bottom of the viewport on a phone even when the page is
   * short (a decision screen), and reserve its height so nothing hides behind
   * it. Without it, the bar sticks while a long page scrolls past.
   */
  pinned?: boolean;
}

/**
 * The actions for the thing on screen, in the thumb zone on a phone (bottom,
 * clear of the home indicator) and inline after the content from `sm` up.
 * One primary action, last; the rest outline. Put the result under it with
 * `ActionMessage`.
 */
const ActionBar = React.forwardRef<HTMLDivElement, ActionBarProps>(
  ({ pinned = false, ...props }, ref) => (
    <>
      {pinned ? (
        <div
          aria-hidden="true"
          data-slot="action-bar-spacer"
          className="h-20 sm:hidden"
        />
      ) : null}
      <div
        ref={ref}
        data-slot="action-bar"
        className={cn(
          "z-10 flex items-center gap-2 bg-background/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-md backdrop-blur max-sm:[&>*]:flex-1 sm:static sm:mx-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none",
          pinned ? "fixed inset-x-0 bottom-0" : "sticky bottom-0 -mx-4",
        )}
        {...props}
      />
    </>
  ),
);
ActionBar.displayName = "ActionBar";

export { ActionBar };
export type { ActionBarProps };
