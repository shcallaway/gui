import * as React from "react";

import { hasNode } from "../lib/present";
import { cn } from "../lib/utils";
import { Label } from "../primitives/label";
import { FieldError } from "./field-error";

type ControlProps = {
  id?: string | undefined;
  required?: boolean | undefined;
  disabled?: boolean | undefined;
  "aria-invalid"?: boolean | undefined;
  "aria-describedby"?: string | undefined;
};

export interface FieldProps {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  /** Override the generated id wired to the label and control. */
  htmlFor?: string;
  /** A single form control (Input, Select, Textarea, …). */
  children: React.ReactElement<ControlProps>;
}

/**
 * Composes a Label + control + optional hint + error into one accessible field.
 * Generates an id, wires `htmlFor`, and — when `error` is set — marks the control
 * `aria-invalid` and points `aria-describedby` at the hint/error. Replaces the
 * `<div><Label/><Input/></div>` boilerplate repeated across every app.
 */
const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  ({ label, hint, error, required, htmlFor, children }, ref) => {
    const generatedId = React.useId();
    const id = htmlFor ?? children.props.id ?? generatedId;
    const isRequired = required ?? children.props.required;
    const isDisabled = children.props.disabled;
    const hintId = hasNode(hint) ? `${id}-hint` : undefined;
    const errorId = hasNode(error) ? `${id}-error` : undefined;
    const describedBy =
      [children.props["aria-describedby"], hintId, errorId]
        .filter(Boolean)
        .join(" ") || undefined;

    const control = React.cloneElement(children, {
      id,
      required: isRequired,
      "aria-invalid": hasNode(error) ? true : children.props["aria-invalid"],
      "aria-describedby": describedBy,
    });

    return (
      <div
        ref={ref}
        data-slot="field"
        className="grid min-w-0 gap-x-6 gap-y-1.5 md:grid-cols-[11rem_minmax(0,1fr)] md:items-start"
      >
        {hasNode(label) ? (
          <Label
            htmlFor={id}
            className={
              isDisabled === true
                ? "cursor-not-allowed opacity-70 md:truncate md:whitespace-nowrap md:pt-2"
                : "md:truncate md:whitespace-nowrap md:pt-2"
            }
          >
            {label}
            {isRequired === true ? (
              <span aria-hidden="true" className="text-destructive">
                {" "}
                *
              </span>
            ) : null}
          </Label>
        ) : null}
        <div
          data-slot="field-control"
          className={cn(
            "grid min-w-0 max-w-(--gui-measure-form) gap-1.5",
            hasNode(label) ? null : "md:col-start-2",
          )}
        >
          {control}
          {hasNode(hint) ? (
            <p
              id={hintId}
              className="text-xs text-muted-foreground [overflow-wrap:anywhere]"
            >
              {hint}
            </p>
          ) : null}
          <FieldError id={errorId}>{error}</FieldError>
        </div>
      </div>
    );
  },
);
Field.displayName = "Field";

export { Field };
