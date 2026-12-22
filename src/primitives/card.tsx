import { cva } from "class-variance-authority";
import * as React from "react";

import type { PlainProps } from "../lib/utils";
import { cn } from "../lib/utils";

const cardVariants = cva(
  "min-w-0 rounded-xl border bg-card text-card-foreground shadow-sm",
);

const cardBodyVariants = cva("min-w-0", {
  variants: {
    padding: {
      none: "p-0",
      compact: "p-3 sm:p-4",
      default: "p-4 sm:p-6",
      relaxed: "p-6 sm:p-8",
    },
  },
  defaultVariants: { padding: "default" },
});

const Card = React.forwardRef<HTMLDivElement, PlainProps<"div">>(
  (props, ref) => (
    <div ref={ref} data-slot="card" className={cn(cardVariants())} {...props} />
  ),
);
Card.displayName = "Card";

const CardHeader = React.forwardRef<HTMLDivElement, PlainProps<"div">>(
  (props, ref) => (
    <div
      ref={ref}
      data-slot="card-header"
      className={cn("flex min-w-0 flex-col space-y-1.5 p-4 sm:p-6")}
      {...props}
    />
  ),
);
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLDivElement,
  PlainProps<"div"> & { headingLevel?: 2 | 3 | 4 }
>(({ headingLevel, ...props }, ref) => {
  const Comp = headingLevel ? (`h${headingLevel}` as const) : "div";
  return (
    <Comp
      ref={ref}
      data-slot="card-title"
      className={cn(
        "min-w-0 font-semibold leading-snug tracking-tight [overflow-wrap:anywhere]",
      )}
      {...props}
    />
  );
});
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<HTMLDivElement, PlainProps<"div">>(
  (props, ref) => (
    <div
      ref={ref}
      data-slot="card-description"
      className={cn(
        "min-w-0 text-sm text-muted-foreground [overflow-wrap:anywhere]",
      )}
      {...props}
    />
  ),
);
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<HTMLDivElement, PlainProps<"div">>(
  (props, ref) => (
    <div
      ref={ref}
      data-slot="card-content"
      className={cn("min-w-0 p-4 pt-0 sm:p-6 sm:pt-0")}
      {...props}
    />
  ),
);
CardContent.displayName = "CardContent";

type CardBodyPadding = "none" | "compact" | "default" | "relaxed";

interface CardBodyProps extends PlainProps<"div"> {
  padding?: CardBodyPadding;
}

/** Fully padded card body for cards without a separate header. */
const CardBody = React.forwardRef<HTMLDivElement, CardBodyProps>(
  ({ padding = "default", ...props }, ref) => (
    <div
      ref={ref}
      data-slot="card-body"
      className={cn(cardBodyVariants({ padding }))}
      {...props}
    />
  ),
);
CardBody.displayName = "CardBody";

const CardFooter = React.forwardRef<HTMLDivElement, PlainProps<"div">>(
  (props, ref) => (
    <div
      ref={ref}
      data-slot="card-footer"
      className={cn("flex min-w-0 items-center p-4 pt-0 sm:p-6 sm:pt-0")}
      {...props}
    />
  ),
);
CardFooter.displayName = "CardFooter";

export {
  Card,
  cardBodyVariants,
  cardVariants,
  CardBody,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
};
export type { CardBodyPadding, CardBodyProps };
