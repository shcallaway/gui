import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "../lib/utils";

const sheetVariants = cva(
  "fixed z-50 min-w-0 max-w-full overflow-x-hidden overflow-y-auto overscroll-contain border-border bg-card text-card-foreground shadow-2xl focus:outline-none",
  {
    variants: {
      side: {
        right: "inset-y-0 right-0 w-full border-l sm:w-96 sm:max-w-[90vw]",
        left: "inset-y-0 left-0 w-full border-r sm:w-96 sm:max-w-[90vw]",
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

export interface SheetProps
  extends
    Omit<
      React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>,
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
      className,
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
          className={cn(sheetVariants({ side }), className)}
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
          <div className="min-w-0 max-w-full">{children}</div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  ),
);
Sheet.displayName = "Sheet";

const SheetClose = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button">
>(({ className, children, ...props }, ref) => (
  <DialogPrimitive.Close
    ref={ref}
    aria-label="Close"
    className={cn(
      "absolute right-2 top-2 flex size-8 touch:tap-target items-center justify-center rounded-md text-lg leading-none text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
      className,
    )}
    {...props}
  >
    {children ?? "×"}
  </DialogPrimitive.Close>
));
SheetClose.displayName = "SheetClose";

export { Sheet, SheetClose, sheetVariants };
