import type { PlainProps } from "../lib/utils";
import { CircleAlert } from "lucide-react";
import * as React from "react";

import { hasNode } from "../lib/present";
import { cn } from "../lib/utils";

interface ActionMessageProps extends PlainProps<"p"> {
  /**
   * - `error`: the action failed and the person must know (announced, red).
   * - `notice`: a neutral outcome of what they just did ("3 approved, 1
   *   expired"), announced politely, in muted text.
   * A cancelled prompt is neither: show nothing (see `useAction`).
   */
  tone: "error" | "notice";
}

/**
 * The result of an action, shown right under the control that ran it. Field
 * validation stays in `Field error`; a persistent state is a `StatusLine`;
 * something that needs attention before anything else is an `Alert`.
 * Renders nothing when empty, so it can stay mounted.
 */
const ActionMessage = React.forwardRef<
  HTMLParagraphElement,
  ActionMessageProps
>(({ tone, children, ...props }, ref) => {
  if (!hasNode(children)) return null;
  return (
    <p
      ref={ref}
      data-slot="action-message"
      data-tone={tone}
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "flex min-w-0 items-start gap-1.5 text-ui [overflow-wrap:anywhere]",
        tone === "error" ? "text-destructive" : "text-muted-foreground",
      )}
      {...props}
    >
      {tone === "error" ? (
        <CircleAlert aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
      ) : null}
      <span className="min-w-0">{children}</span>
    </p>
  );
});
ActionMessage.displayName = "ActionMessage";

export { ActionMessage };
export type { ActionMessageProps };
