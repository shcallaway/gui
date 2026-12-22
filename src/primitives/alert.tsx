import { cva, type VariantProps } from "class-variance-authority";
import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react";
import * as React from "react";

import type { Tone } from "../lib/tone";
import { cn } from "../lib/utils";

const alertVariants = cva(
  "relative min-w-0 w-full rounded-lg border bg-card px-4 py-3 text-sm [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:size-4 [&>svg+div]:translate-y-[-3px] [&>svg~*]:pl-7",
  {
    variants: {
      variant: {
        default: "text-card-foreground",
        destructive: "text-card-foreground [&>svg]:text-destructive",
        warning: "text-card-foreground [&>svg]:text-warning",
        success: "text-card-foreground [&>svg]:text-success",
        info: "text-card-foreground [&>svg]:text-info",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

/** The shared `tone` names, as the Alert variant that carries each one. */
const toneVariant = {
  neutral: "default",
  info: "info",
  success: "success",
  warning: "warning",
  danger: "destructive",
} as const satisfies Record<Tone, string>;

export interface AlertProps
  extends React.ComponentProps<"div">, VariantProps<typeof alertVariants> {
  /**
   * Live-region behavior for content inserted after an action. Set to `false`
   * for permanent guidance or other static panels that should not announce
   * themselves as status changes.
   */
  announce?: boolean | "polite" | "assertive";
  /**
   * Status tone shared with Badge, StatusDot and Toast. When set it picks the
   * matching variant (`danger` is the destructive one) and wins over `variant`.
   */
  tone?: Tone;
}

/**
 * A message that needs attention now, before the rest of the page. Tones
 * have one meaning each:
 * - `warning`: something is wrong or about to go wrong, and the person can
 *   fix it: always name the fix (an `AlertActions` button or a link).
 * - `danger`: something failed and blocks the page.
 * - `info`: a one-off fact the person has not seen yet.
 * - `success`: rarely; the outcome of an action goes under its control
 *   (`ActionMessage`) or in a `Toast`.
 * Never an Alert: a normal or deliberately chosen state (a mode that is on,
 * a connection that is up). That is a `StatusLine`. A cancelled prompt is not
 * an error and shows nothing.
 */
function liveRegion(
  announce: AlertProps["announce"],
  variant: AlertProps["variant"],
): "polite" | "assertive" | undefined {
  if (announce === false) return undefined;
  if (typeof announce === "string") return announce;
  return variant === "destructive" ? "assertive" : "polite";
}

function liveRole(
  live: "polite" | "assertive" | undefined,
): "alert" | "status" | undefined {
  if (!live) return undefined;
  return live === "assertive" ? "alert" : "status";
}

/** Every tone but neutral leads with its icon, so no two alerts differ in shape. */
const variantIcon = {
  destructive: CircleAlert,
  warning: TriangleAlert,
  success: CircleCheck,
  info: Info,
} as const;

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    { announce = true, className, variant: variantProp, tone, ...props },
    ref,
  ) => {
    const variant = tone ? toneVariant[tone] : variantProp;
    const live = liveRegion(announce, variant);
    const Icon =
      variant === undefined || variant === null || variant === "default"
        ? null
        : variantIcon[variant];
    return (
      <div
        ref={ref}
        role={liveRole(live)}
        aria-live={live}
        aria-atomic={live ? "true" : undefined}
        data-slot="alert"
        data-tone={tone}
        className={cn(alertVariants({ variant }), className)}
        {...props}
      >
        {Icon === null ? null : <Icon aria-hidden="true" />}
        {props.children}
      </div>
    );
  },
);
Alert.displayName = "Alert";

const AlertTitle = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "mb-1 min-w-0 font-medium leading-snug tracking-tight [overflow-wrap:anywhere]",
      className,
    )}
    {...props}
  />
));
AlertTitle.displayName = "AlertTitle";

const AlertDescription = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "min-w-0 text-sm [overflow-wrap:anywhere] [&_p]:leading-relaxed",
      className,
    )}
    {...props}
  />
));
AlertDescription.displayName = "AlertDescription";

/** Wraps one or more alert actions with consistent separation and wrapping. */
const AlertActions = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("mt-3 flex flex-wrap items-center gap-2", className)}
    {...props}
  />
));
AlertActions.displayName = "AlertActions";

export { Alert, AlertActions, AlertTitle, AlertDescription, alertVariants };
