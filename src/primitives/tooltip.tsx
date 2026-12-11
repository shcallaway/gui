import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

import { cn } from "../lib/utils";
import { Kbd, KbdGroup } from "./kbd";

/**
 * Wrap the app (or a subtree) once so tooltips share open/close delays.
 * `Tooltip` also works standalone — it renders its own provider.
 */
const TooltipProvider = ({
  delayDuration = 300,
  skipDelayDuration = 200,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) => (
  <TooltipPrimitive.Provider
    delayDuration={delayDuration}
    skipDelayDuration={skipDelayDuration}
    {...props}
  />
);
TooltipProvider.displayName = "TooltipProvider";

const Tooltip = ({
  delayDuration,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) => (
  <TooltipProvider delayDuration={delayDuration}>
    <TooltipPrimitive.Root {...props} />
  </TooltipProvider>
);
Tooltip.displayName = "Tooltip";

const TooltipTrigger = TooltipPrimitive.Trigger;

export interface TooltipContentProps
  extends React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content> {
  /** Keyboard shortcut rendered as Kbd chips after the label, e.g. ["⌘", "K"]. */
  shortcut?: string[];
}

/** Compact dark-surface label: 12px text, popover chrome, optional shortcut. */
const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  TooltipContentProps
>(({ className, sideOffset = 6, shortcut, children, ...props }, ref) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "z-50 flex max-w-xs items-center gap-2 rounded-md border border-border bg-popover px-2 py-1 text-xs font-medium text-popover-foreground shadow-floating [overflow-wrap:anywhere]",
        className,
      )}
      {...props}
    >
      <span className="min-w-0">{children}</span>
      {shortcut && shortcut.length > 0 ? (
        <KbdGroup>
          {shortcut.map((key, i) => (
            <Kbd key={`${key}-${i}`} className="h-4 min-w-4 text-2xs">
              {key}
            </Kbd>
          ))}
        </KbdGroup>
      ) : null}
    </TooltipPrimitive.Content>
  </TooltipPrimitive.Portal>
));
TooltipContent.displayName = TooltipPrimitive.Content.displayName;

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
