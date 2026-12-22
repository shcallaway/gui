import { Check, Copy } from "lucide-react";
import * as React from "react";

import { hasText } from "../lib/has-text";
import { useCopy } from "../lib/use-copy";
import type { PlainProps } from "../lib/utils";
import { cn } from "../lib/utils";
import { BaseButton } from "../primitives/button";
import { Input } from "../primitives/input";

interface CopyFieldProps extends Omit<
  PlainProps<"div">,
  "children" | "onCopy"
> {
  /** The text shown and copied. */
  value: string;
  /**
   * Accessible name for the button ("Copy <label>") and, without an `id`
   * wired to a Label, for the field. `id`, `aria-describedby` and
   * `aria-invalid` go to the input so Field can wrap it.
   */
  label?: string;
  copyLabel?: string;
}

/**
 * A read-only value with a Copy button: connect URLs, ids, commands that fit
 * on one line. Wrap it in Field for a visible label; use CodeBlock for
 * multi-line code.
 */
const CopyField = React.forwardRef<HTMLDivElement, CopyFieldProps>(
  (
    {
      value,
      label,
      copyLabel = "Copy",
      id,
      "aria-describedby": describedBy,
      "aria-invalid": invalid,
      ...props
    },
    ref,
  ) => {
    const { copied, copy } = useCopy();
    return (
      <div
        ref={ref}
        data-slot="copy-field"
        data-state={copied ? "copied" : "idle"}
        className={cn(
          "flex min-w-0 items-center gap-2 [&>input]:flex-1 [&>input]:font-mono",
        )}
        {...props}
      >
        <Input
          readOnly
          value={value}
          id={id}
          aria-label={hasText(id) ? undefined : (label ?? "Value")}
          aria-describedby={describedBy}
          aria-invalid={invalid}
          onFocus={(event) => {
            event.currentTarget.select();
          }}
        />
        <BaseButton
          type="button"
          variant="outline"
          aria-label={`${copyLabel} ${label ?? "value"}`}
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
    );
  },
);
CopyField.displayName = "CopyField";

export { CopyField };
export type { CopyFieldProps };
