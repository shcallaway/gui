import * as React from "react";

import { CodeBlock } from "../components/code-block";
import { hasNode } from "../lib/present";
import { cn } from "../lib/utils";
import { Alert, AlertDescription, AlertTitle } from "../primitives/alert";

interface SecretRevealProps extends Omit<
  React.ComponentProps<typeof Alert>,
  "title" | "variant"
> {
  /** The one-time secret (API token, key, …). */
  value: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Label for the copyable block. */
  label?: string;
}

/**
 * One-time secret disclosure: a success notice with a copyable block, for
 * credentials that are shown once at creation and never again. Extra content
 * (e.g. a ready-to-paste connect command) goes in children.
 */
const SecretReveal = React.forwardRef<HTMLDivElement, SecretRevealProps>(
  (
    {
      value,
      title = "Copy it now",
      description = "It won't be shown again.",
      label = "Token",
      className,
      children,
      ...props
    },
    ref,
  ) => (
    <Alert
      ref={ref}
      variant="success"
      className={cn("space-y-3", className)}
      {...props}
    >
      <div>
        <AlertTitle>{title}</AlertTitle>
        {hasNode(description) ? (
          <AlertDescription className="text-muted-foreground">
            {description}
          </AlertDescription>
        ) : null}
      </div>
      <CodeBlock label={label} value={value} wrap />
      {children}
    </Alert>
  ),
);
SecretReveal.displayName = "SecretReveal";

export { SecretReveal };
export type { SecretRevealProps };
