import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import * as React from "react";

import { isPresent } from "../lib/present";
import { cn } from "../lib/utils";
import { Kbd, KbdGroup } from "./kbd";

const DropdownMenu = DropdownMenuPrimitive.Root;
const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
const DropdownMenuGroup = DropdownMenuPrimitive.Group;

const DropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(({ className, sideOffset = 4, align = "end", ...props }, ref) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      align={align}
      className={cn(
        "z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[10rem] max-w-[calc(100vw-1rem)] overflow-x-hidden overflow-y-auto overscroll-contain rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
        className,
      )}
      {...props}
    />
  </DropdownMenuPrimitive.Portal>
));
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName;

/**
 * Right-aligned shortcut hint for a menu item. Pass an array of keys to
 * render Kbd chips (`["⌘", "K"]`) or any node for custom text.
 */
const DropdownMenuShortcut = ({
  keys,
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & { keys?: string[] }) => (
  <span
    className={cn(
      "ml-auto flex shrink-0 items-center pl-4 text-xs text-muted-foreground",
      className,
    )}
    {...props}
  >
    {keys ? (
      <KbdGroup>
        {keys.map((key, i) => (
          <Kbd
            // oxlint-disable-next-line react/no-array-index-key -- keys are plain strings that may repeat; the list is static and order-significant
            key={`${key}-${i}`}
          >
            {key}
          </Kbd>
        ))}
      </KbdGroup>
    ) : (
      children
    )}
  </span>
);
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";

const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> & {
    variant?: "default" | "destructive";
    /**
     * Optional trailing shortcut: an array of keys renders Kbd chips,
     * any other node renders as muted text.
     */
    shortcut?: string[] | React.ReactNode;
  }
>(({ className, variant = "default", shortcut, children, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex min-w-0 cursor-pointer select-none items-center rounded-md px-2 py-1.5 touch:min-h-11 text-sm outline-none transition-colors [overflow-wrap:anywhere] focus:bg-accent focus:text-accent-foreground focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      variant === "destructive" &&
        "text-destructive focus:bg-destructive/10 focus:text-destructive",
      isPresent(shortcut) && "gap-2",
      className,
    )}
    {...props}
  >
    {isPresent(shortcut) ? (
      <>
        <span className="min-w-0 flex-1">{children}</span>
        {Array.isArray(shortcut) ? (
          <DropdownMenuShortcut keys={shortcut as string[]} />
        ) : (
          <DropdownMenuShortcut>{shortcut}</DropdownMenuShortcut>
        )}
      </>
    ) : (
      children
    )}
  </DropdownMenuPrimitive.Item>
));
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName;

const DropdownMenuLabel = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Label
    ref={ref}
    className={cn(
      "min-w-0 px-2.5 py-1.5 text-2xs font-medium uppercase tracking-[0.09em] text-faint [overflow-wrap:anywhere]",
      className,
    )}
    {...props}
  />
));
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName;

const DropdownMenuSeparator = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator
    ref={ref}
    className={cn("-mx-1 my-1 h-px bg-border", className)}
    {...props}
  />
));
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName;

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuGroup,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
};
