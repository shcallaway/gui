import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { hasNode } from "../lib/present";
import { cn } from "../lib/utils";

const DialogTrigger = DialogPrimitive.Trigger;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;

const DialogOverlay = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    data-slot="dialog-overlay"
    className={cn("fixed inset-0 z-50 bg-scrim", className)}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

const dialogContentVariants = cva(
  "fixed left-1/2 top-1/2 z-50 min-w-0 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-lg border bg-background p-6 text-foreground shadow-lg focus:outline-none",
  {
    variants: {
      size: { sm: "max-w-sm", md: "max-w-md", lg: "max-w-xl" },
    },
    defaultVariants: { size: "md" },
  },
);

/**
 * Centered modal dialog built on Radix. Renders its own overlay and a close
 * button; pair with DialogHeader/DialogTitle/DialogFooter for structure.
 */
export interface DialogContentProps
  extends
    React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>,
    VariantProps<typeof dialogContentVariants> {
  /**
   * When false, disables the built-in close button and prevents Escape or
   * outside-pointer dismissal. Explicit DialogClose controls still work.
   */
  dismissible?: boolean | undefined;
}

const DialogContent = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Content>,
  DialogContentProps
>(
  (
    {
      className,
      children,
      size,
      dismissible = true,
      onEscapeKeyDown,
      onPointerDownOutside,
      ...props
    },
    ref,
  ) => (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        data-slot="dialog-content"
        className={cn(dialogContentVariants({ size }), className)}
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
        {children}
        <DialogPrimitive.Close
          aria-label="Close"
          data-slot="dialog-close"
          disabled={!dismissible}
          className="absolute right-2 top-2 flex size-8 touch:tap-target items-center justify-center rounded-md text-lg leading-none text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
        >
          ×
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPortal>
  ),
);
DialogContent.displayName = DialogPrimitive.Content.displayName;

const DialogHeader = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="dialog-header"
    className={cn("mb-4 flex min-w-0 flex-col gap-1.5", className)}
    {...props}
  />
);
DialogHeader.displayName = "DialogHeader";

const DialogFooter = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="dialog-footer"
    className={cn(
      "sticky -bottom-4 z-10 -mx-4 mt-5 flex flex-col-reverse gap-2 bg-popover px-4 pb-4 pt-3 sm:-bottom-5 sm:-mx-5 sm:flex-row sm:items-center sm:justify-end sm:px-5 sm:pb-5",
      className,
    )}
    {...props}
  />
);
DialogFooter.displayName = "DialogFooter";

const DialogTitle = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    data-slot="dialog-title"
    className={cn(
      "min-w-0 text-ui-lg font-semibold tracking-tight [overflow-wrap:anywhere]",
      className,
    )}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

const DialogDescription = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    data-slot="dialog-description"
    className={cn(
      "min-w-0 text-ui text-muted-foreground [overflow-wrap:anywhere]",
      className,
    )}
    {...props}
  />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

export interface DialogProps extends Omit<
  DialogPrimitive.DialogProps,
  "onOpenChange"
> {
  /** Called with the next open state. A property (not a method) so it can be passed on unbound. */
  onOpenChange?: (open: boolean) => void;
  /**
   * Shorthand: when set, Dialog renders the content, header and footer for
   * you. Leave it out to compose DialogContent,
   * DialogHeader and the rest yourself.
   */
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Right-aligned footer actions (e.g. Cancel / Save buttons). */
  footer?: React.ReactNode;
  /** Called when the dialog closes (Escape, backdrop, close button). */
  onClose?: () => void;
  /** Shorthand only: see DialogContent `dismissible`. */
  dismissible?: boolean | undefined;
  /** Shorthand only: content width. */
  size?: DialogContentProps["size"];
  /** Shorthand only: classes for the content panel. */
  className?: string;
  /** Shorthand only: any other DialogContent prop. */
  contentProps?: Omit<DialogContentProps, "children" | "title">;
  /** Shorthand only: ref to the content panel. */
  contentRef?: React.Ref<React.ComponentRef<typeof DialogContent>>;
}

/**
 * The dialog root. Use it as the Radix root with the parts above, or pass
 * `title` (and `description`, `footer`) to get the common titled dialog in
 * one element.
 */
function Dialog({
  title,
  description,
  footer,
  onClose,
  onOpenChange,
  dismissible,
  size,
  className,
  contentProps,
  contentRef,
  children,
  ...root
}: DialogProps) {
  const handleOpenChange = (next: boolean) => {
    onOpenChange?.(next);
    if (!next) onClose?.();
  };
  if (title === undefined) {
    return (
      <DialogPrimitive.Root onOpenChange={handleOpenChange} {...root}>
        {children}
      </DialogPrimitive.Root>
    );
  }
  return (
    <DialogPrimitive.Root onOpenChange={handleOpenChange} {...root}>
      <DialogContent
        ref={contentRef}
        size={size}
        dismissible={dismissible}
        className={className}
        {...contentProps}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {hasNode(description) ? (
            <DialogDescription>{description}</DialogDescription>
          ) : null}
        </DialogHeader>
        {children}
        {hasNode(footer) ? <DialogFooter>{footer}</DialogFooter> : null}
      </DialogContent>
    </DialogPrimitive.Root>
  );
}

export {
  Dialog,
  dialogContentVariants,
  DialogTrigger,
  DialogPortal,
  DialogClose,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};
