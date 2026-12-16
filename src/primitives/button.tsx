import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../lib/utils";
import { Spinner } from "./spinner";

const buttonVariants = cva(
  "relative inline-flex max-w-full items-center justify-center gap-2 rounded-md text-center text-ui font-medium leading-snug transition-colors duration-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[inset_0_1px_0_0_rgb(255_255_255/0.12)] hover:bg-primary-hover",
        secondary:
          "border border-border bg-secondary text-secondary-foreground hover:bg-accent",
        outline:
          "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground",
        // Quiet by convention: hover changes text color, never background.
        ghost: "text-muted-foreground hover:text-foreground",
        // Destructive actions stay quiet until the pointer commits to them.
        "ghost-destructive": "text-muted-foreground hover:text-destructive",
        destructive:
          "bg-destructive-solid text-destructive-foreground hover:bg-destructive-solid-hover",
        link: "text-[color-mix(in_oklab,var(--primary)_85%,var(--foreground))] underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-8 px-3 py-1.5 touch:min-h-10 touch:tap-target",
        sm: "min-h-7 rounded-md px-2.5 py-1 text-xs touch:min-h-8 touch:tap-target",
        lg: "min-h-9 rounded-md px-4 py-2 text-sm touch:min-h-11",
        icon: "size-8 shrink-0 p-0 touch:size-11",
      },
      wrap: {
        false: "shrink-0 whitespace-nowrap",
        true: "min-w-0 whitespace-normal [overflow-wrap:anywhere]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      wrap: false,
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      wrap,
      asChild = false,
      loading,
      disabled,
      type,
      onClick,
      onClickCapture,
      tabIndex,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    const spinnerSize = size === "sm" ? "sm" : "default";
    const isDisabled = Boolean(disabled || loading);
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, wrap, className }))}
        ref={ref}
        type={asChild ? undefined : (type ?? "button")}
        disabled={asChild ? undefined : isDisabled}
        aria-disabled={asChild && isDisabled ? true : undefined}
        aria-busy={loading || undefined}
        tabIndex={asChild && isDisabled ? -1 : tabIndex}
        onClickCapture={(event: React.MouseEvent<HTMLButtonElement>) => {
          if (asChild && isDisabled) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          onClickCapture?.(event);
        }}
        onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
          if (asChild && isDisabled) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          onClick?.(event);
        }}
        {...props}
      >
        {loading ? (
          <Spinner
            decorative
            size={spinnerSize}
            className="text-current opacity-70"
          />
        ) : null}
        <Slottable>{children}</Slottable>
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
