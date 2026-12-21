import { Slot } from "@radix-ui/react-slot";
import * as React from "react";

import { cn } from "../lib/utils";

const PageTitle = React.forwardRef<
  HTMLHeadingElement,
  React.ComponentProps<"h1"> & { align?: "start" | "center" }
>(({ className, align = "start", children, ...props }, ref) => (
  <h1
    ref={ref}
    className={cn(
      "min-w-0 text-2xl font-semibold tracking-[-0.022em] [overflow-wrap:anywhere]",
      align === "center" && "text-center",
      className,
    )}
    {...props}
  >
    {children}
  </h1>
));
PageTitle.displayName = "PageTitle";

const PageDescription = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentProps<"p"> & { size?: "xs" | "sm" }
>(({ className, size = "sm", ...props }, ref) => (
  <p
    ref={ref}
    className={cn(
      "min-w-0 max-w-(--gui-measure-reading) text-muted-foreground [overflow-wrap:anywhere]",
      size === "xs" ? "text-xs" : "text-sm",
      className,
    )}
    {...props}
  />
));
PageDescription.displayName = "PageDescription";

interface TextLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  asChild?: boolean;
  muted?: boolean;
  mono?: boolean;
}

const TextLink = React.forwardRef<HTMLAnchorElement, TextLinkProps>(
  (
    { asChild = false, muted = false, mono = false, className, ...props },
    ref,
  ) => {
    const Comp = asChild ? Slot : "a";
    return (
      <Comp
        ref={ref}
        className={cn(
          "min-w-0 rounded-sm font-medium underline-offset-4 [overflow-wrap:anywhere] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          muted ? "text-muted-foreground" : "text-foreground",
          mono && "font-mono",
          className,
        )}
        {...props}
      />
    );
  },
);
TextLink.displayName = "TextLink";

const Code = React.forwardRef<HTMLElement, React.ComponentProps<"code">>(
  ({ className, ...props }, ref) => (
    <code ref={ref} className={cn("font-mono", className)} {...props} />
  ),
);
Code.displayName = "Code";

export { Code, PageDescription, PageTitle, TextLink };
export type { TextLinkProps };
