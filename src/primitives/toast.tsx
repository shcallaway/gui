import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import * as React from "react";

import type { Tone } from "../lib/tone";
import { cn } from "../lib/utils";
import { StatusDot } from "./status-dot";

const ToastViewport = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- ToastViewport is a div by contract; swapping to <section> changes the element type
    role="region"
    aria-label="Notifications"
    data-slot="toast-viewport"
    className={cn(
      "pointer-events-none fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2 sm:right-5",
      className,
    )}
    {...props}
  />
));
ToastViewport.displayName = "ToastViewport";

const toastVariants = cva("", {
  variants: {
    variant: {
      // A card in the viewport: title, description, actions, dismiss.
      card: "pointer-events-auto relative block min-w-0 rounded-lg border bg-popover px-3.5 py-3 text-sm leading-relaxed text-popover-foreground shadow-md transition-colors duration-normal has-[[data-toast-close]]:pr-9",
      // A one-line, non-interactive result pill, centred at the bottom.
      pill: "pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-50 max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-full border border-border bg-foreground px-4 py-2 text-center font-mono text-ui font-medium leading-snug text-background shadow-lg [overflow-wrap:anywhere]",
    },
    tone: {
      neutral: "",
      info: "",
      success: "",
      warning: "",
      danger: "",
    },
    pulse: { true: "motion-safe:animate-pulse", false: "" },
  },
  compoundVariants: [
    { variant: "card", tone: "info", class: "border-info/60" },
    { variant: "card", tone: "success", class: "border-success/60" },
    { variant: "card", tone: "warning", class: "border-warning/60" },
    { variant: "card", tone: "danger", class: "border-destructive/60" },
  ],
  defaultVariants: { variant: "card", tone: "neutral", pulse: false },
});

type ToastProps = React.ComponentProps<"div"> & {
  asChild?: boolean;
  /**
   * `card` (default) is the toast with parts. `pill` is the compact status
   * result: it announces itself as a live region.
   */
  variant?: "card" | "pill";
  /**
   * Status tone shared with Badge, Alert and StatusDot. On a card it tints
   * the border like Alert does; on a pill it adds a leading dot.
   */
  tone?: Tone;
  /** Pill only: a dimmed lead-in before the message. */
  dimPrefix?: React.ReactNode;
  /** Pill only: pulse while a result is pending. Never under reduced motion. */
  pulse?: boolean;
};

const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  (
    {
      asChild = false,
      variant = "card",
      tone,
      dimPrefix,
      pulse = false,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const classes = cn(
      toastVariants({ variant, tone, pulse: variant === "pill" && pulse }),
      className,
    );
    if (variant === "pill") {
      return (
        <div
          ref={ref}
          // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- the pill toast is a div by contract; swapping to <output> changes the element type
          role="status"
          aria-live="polite"
          aria-atomic="true"
          data-slot="toast"
          data-variant="pill"
          data-tone={tone}
          className={classes}
          {...props}
        >
          {tone ? (
            <StatusDot tone={tone} className="mr-2 align-middle" />
          ) : null}
          {dimPrefix ? <span className="opacity-70">{dimPrefix}</span> : null}
          {children}
        </div>
      );
    }
    const Comp = asChild ? Slot : "div";
    return (
      <Comp
        ref={ref}
        data-slot="toast"
        data-variant="card"
        data-tone={tone}
        className={classes}
        {...props}
      >
        {children}
      </Comp>
    );
  },
);
Toast.displayName = "Toast";

const ToastTitle = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("font-medium", className)} {...props} />
));
ToastTitle.displayName = "ToastTitle";

const ToastDescription = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("mt-0.5 text-xs text-muted-foreground", className)}
    {...props}
  />
));
ToastDescription.displayName = "ToastDescription";

/** Compact inline action (e.g. Undo, View) placed after the description. */
const ToastAction = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button">
>(({ className, type = "button", ...props }, ref) => (
  <button
    ref={ref}
    // oxlint-disable-next-line react/button-has-type -- type is a prop that defaults to "button"
    type={type}
    className={cn(
      "relative mt-2 inline-flex h-6 touch:h-8 touch:tap-target items-center rounded-md border border-border bg-secondary px-2 text-xs font-medium text-secondary-foreground transition-colors duration-fast hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      className,
    )}
    {...props}
  />
));
ToastAction.displayName = "ToastAction";

/** Top-right dismiss button; the toast pads its right edge automatically. */
const ToastClose = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button">
>(({ className, type = "button", children, ...props }, ref) => (
  <button
    ref={ref}
    // oxlint-disable-next-line react/button-has-type -- type is a prop that defaults to "button"
    type={type}
    aria-label="Dismiss"
    data-toast-close=""
    className={cn(
      "absolute top-2 right-2 flex size-6 touch:size-8 touch:tap-target items-center justify-center rounded-md text-muted-foreground transition-colors duration-fast hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      className,
    )}
    {...props}
  >
    {children ?? (
      <svg
        viewBox="0 0 12 12"
        fill="none"
        aria-hidden="true"
        className="size-3"
      >
        <path
          d="M3 3l6 6M9 3l-6 6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    )}
  </button>
));
ToastClose.displayName = "ToastClose";

export type { ToastProps };
export {
  Toast,
  toastVariants,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastTitle,
  ToastViewport,
};
