import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "../lib/utils";
import { Spinner } from "./spinner";

const buttonVariants = cva(
  "relative inline-flex max-w-full items-center justify-center gap-2 rounded-md text-center text-sm font-medium transition-all outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100 disabled:shadow-none aria-disabled:bg-muted aria-disabled:text-muted-foreground aria-disabled:opacity-100",
        secondary:
          "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        destructive:
          "bg-destructive-solid text-destructive-foreground shadow-xs hover:bg-destructive-solid-hover",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-9 px-4 py-2 touch:min-h-10 touch:tap-target",
        sm: "min-h-8 gap-1.5 rounded-md px-3 touch:min-h-9 touch:tap-target",
        lg: "min-h-10 rounded-md px-6 touch:min-h-11",
        icon: "size-9 shrink-0 p-0 touch:size-11",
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

interface BaseButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

const BaseButton = React.forwardRef<HTMLButtonElement, BaseButtonProps>(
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
    const isDisabled = disabled === true || loading === true;
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, wrap, className }))}
        ref={ref}
        type={asChild ? undefined : (type ?? "button")}
        disabled={asChild ? undefined : isDisabled}
        aria-disabled={asChild && isDisabled ? true : undefined}
        aria-busy={loading === true ? true : undefined}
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
        {loading === true ? (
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
BaseButton.displayName = "BaseButton";

/**
 * The page-level Button: two styles and nothing else (Primer's primary and
 * secondary, shadcn's `default` and `outline`). There is no size, no
 * className and no other variant; the one primary action of a page goes in the
 * page template's `action` slot, row actions go in a ResourceList. The
 * destructive style exists only inside ConfirmDialog.
 */
export interface ButtonProps extends Omit<
  BaseButtonProps,
  "variant" | "size" | "wrap" | "className"
> {
  variant?: "default" | "outline";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "default", ...props }, ref) => (
    <BaseButton ref={ref} variant={variant} {...props} />
  ),
);
Button.displayName = "Button";

export { BaseButton, Button };
