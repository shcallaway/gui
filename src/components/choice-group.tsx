import * as React from "react";

import { hasText } from "../lib/has-text";
import { cn } from "../lib/utils";

interface ChoiceOption {
  value: string;
  label: string;
  /** One line saying what choosing it does. */
  description?: string;
  disabled?: boolean;
}

interface ChoiceGroupProps {
  options: ChoiceOption[];
  value: string;
  onValueChange: (value: string) => void;
  /** Names the setting ("Approval mode"). Required for assistive tech. */
  "aria-label": string;
  disabled?: boolean;
}

/**
 * Pick one value for a setting (shadcn RadioGroup cards, Primer RadioGroup):
 * full-width stacked options, each with its label and a one-line description,
 * at every width, so three choices never overflow a phone. Tabs are for
 * navigation and ToggleGroup is for view filters; a form value is a ChoiceGroup.
 */
function ChoiceGroup({
  options,
  value,
  onValueChange,
  disabled = false,
  "aria-label": ariaLabel,
}: ChoiceGroupProps) {
  const name = React.useId();
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      data-slot="choice-group"
      className="grid min-w-0 gap-2"
    >
      {options.map((option) => (
        <label
          key={option.value}
          className={cn(
            "flex min-w-0 cursor-pointer items-start gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm transition-colors has-[:checked]:border-primary has-[:checked]:bg-accent has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50",
          )}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            disabled={disabled || option.disabled === true}
            onChange={() => {
              onValueChange(option.value);
            }}
            className="mt-0.5 size-4 shrink-0 accent-primary"
          />
          <span className="min-w-0 space-y-0.5">
            <span className="block font-medium [overflow-wrap:anywhere]">
              {option.label}
            </span>
            {hasText(option.description) ? (
              <span className="block text-muted-foreground [overflow-wrap:anywhere]">
                {option.description}
              </span>
            ) : null}
          </span>
        </label>
      ))}
    </div>
  );
}

export { ChoiceGroup };
export type { ChoiceGroupProps, ChoiceOption };
