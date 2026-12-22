import type { PlainPropsWithoutRef } from "../lib/utils";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "../lib/utils";

const sheetVariants = cva(
  "fixed z-50 min-w-0 max-w-full overflow-x-hidden overflow-y-auto overscroll-contain border-border bg-background text-foreground shadow-2xl focus:outline-none",
  {
    variants: {
      side: {
        right: "inset-y-0 right-0 w-full border-l sm:w-96",
        left: "inset-y-0 left-0 w-full border-r sm:w-96",
        top: "inset-x-0 top-0 max-h-[80dvh] border-b",
        bottom:
          "inset-x-0 bottom-0 max-h-[80dvh] border-t pb-[env(safe-area-inset-bottom)]",
      },
    },
    defaultVariants: {
      side: "right",
    },
  },
);

interface SheetProps
  extends
    Omit<
      PlainPropsWithoutRef<typeof DialogPrimitive.Content>,
      "title"
    >,
    VariantProps<typeof sheetVariants> {
  open: boolean;
  /** Called on overlay click, Escape, or the close button. */
  onClose: () => void;
  /** Prevent Escape and backdrop dismissal while keeping explicit close controls available. */
  dismissible?: boolean;
  /** Accessible name for the panel (always visually hidden). Render your own
   * visible heading in `children`. Defaults to "Panel" if omitted. */
  title?: React.ReactNode;
}

/**
 * Controlled slide-over panel, built on Radix Dialog so it gets a real focus
 * trap, focus-on-open, return-focus, Escape handling, and scroll lock for free.
 * Keeps the controlled `open`/`onClose` API. Pass `title` for the accessible
 * name (visually hidden); render your own visible heading in `children`.
 */
const Sheet = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Content>,
  SheetProps
>(
  (
    {
      open,
      onClose,
      side,
      children,
      title,
      dismissible = true,
      onEscapeKeyDown,
      onPointerDownOutside,
      ...props
    },
    ref,
  ) => (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-scrim" />
        <DialogPrimitive.Content
          ref={ref}
          aria-describedby={undefined}
          className={cn(sheetVariants({ side }))}
          onEscapeKeyDown={(event) => {
            onEscapeKeyDown?.(event);
            if (!dismissible) event.preventDefault();
          }}
          onPointerDownOutside={(event) => {
            onPointerDownOutside?.(event);
            if (!dismissible) event.preventDefault();
          }}
          {...props}
        >
          {/* Always visually hidden — this is purely the accessible name.
              Render your own visible heading in `children`. */}
          <DialogPrimitive.Title className="sr-only">
            {title ?? "Panel"}
          </DialogPrimitive.Title>
          <div className="flex h-full min-h-0 min-w-0 max-w-full flex-col">
            {children}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  ),
);
Sheet.displayName = "Sheet";

export { Sheet };
