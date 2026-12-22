import { Check, Copy } from "lucide-react";
import * as React from "react";

import { useCopy } from "../lib/use-copy";
import { cn } from "../lib/utils";
import { BaseButton } from "../primitives/button";

export interface CodeBlockProps extends Omit<
  React.ComponentProps<"div">,
  "children"
> {
  value: string;
  label?: React.ReactNode;
  copyLabel?: string;
  /**
   * Long lines always wrap (GitHub, Primer): a block never scrolls sideways.
   * Cap the height and scroll inside (320px). Only for logs and other output
   * read from the bottom; code and payloads show in full, so a page never
   * holds a scroll box per block.
   */
  scroll?: boolean;
}

const CodeBlock = React.forwardRef<HTMLDivElement, CodeBlockProps>(
  (
    {
      className,
      value,
      label,
      copyLabel = "Copy",
      scroll = false,
      ...props
    },
    ref,
  ) => {
    const { copied, copy } = useCopy();

    return (
      <div
        ref={ref}
        data-slot="code-block"
        className={cn("overflow-hidden rounded-lg bg-muted/40", className)}
        {...props}
      >
        <div className="flex items-center justify-between gap-3 px-3 py-2">
          <span className="min-w-0 truncate text-xs font-medium text-muted-foreground">
            {label ?? "Code"}
          </span>
          <BaseButton
            type="button"
            size="sm"
            variant="ghost"
            aria-label={`${copyLabel} ${typeof label === "string" ? label : "code"}`}
            onClick={() => {
              copy(value);
            }}
          >
            {copied ? (
              <Check aria-hidden="true" className="size-3.5" />
            ) : (
              <Copy aria-hidden="true" className="size-3.5" />
            )}
            {copied ? "Copied" : copyLabel}
          </BaseButton>
        </div>
        <pre
          className={cn(
            scroll ? "max-h-80 overflow-y-auto" : "",
            "whitespace-pre-wrap break-words p-3 font-mono text-xs leading-relaxed text-foreground",
          )}
        >
          {value}
        </pre>
      </div>
    );
  },
);
CodeBlock.displayName = "CodeBlock";

export { CodeBlock };
