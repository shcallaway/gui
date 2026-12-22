import * as React from "react";

import { hasNode } from "../lib/present";
import { Checkbox } from "../primitives/checkbox";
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
  /** Sets the control's `required` attribute. Required fields carry no marker. */
  required?: boolean;
  /**
   * Marks the field "(optional)" after its label. The one convention
   * (Polaris, Primer): mark optional fields only, never required ones.
   */
  optional?: boolean;
  /** Override the generated id wired to the label and control. */
  htmlFor?: string;
  /** A single form control (Input, Select, Textarea, …). */
  children: React.ReactElement<ControlProps>;
}

/**
 * Composes a Label + control + optional hint + error into one accessible field.
 * Generates an id, wires `htmlFor`, and — when `error` is set — marks the control
 * `aria-invalid` and points `aria-describedby` at the hint/error. Replaces the
 * `<div><Label/><Input/></div>` boilerplate repeated across every app. The label
 * stacks above the control in pages, dialogs and sheets alike; a `Checkbox` gets
 * its label beside it.
 */
const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  ({ label, hint, error, required, optional, htmlFor, children }, ref) => {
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

    if (children.type === Checkbox) {
      // A checkbox has its label beside it, never above, and never truncated
      // (shadcn, Primer): the label and hint wrap in the space left of the box.
      return (
        <div
          ref={ref}
          data-slot="field"
          className="grid min-w-0 grid-cols-[auto_1fr] items-start gap-x-3 gap-y-1"
        >
          <div className="pt-0.5">{control}</div>
          <div className="grid min-w-0 gap-1">
            {hasNode(label) ? (
              <Label htmlFor={id} className="leading-5">
                {label}
              </Label>
            ) : null}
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
    }

    return (
      <div ref={ref} data-slot="field" className="grid min-w-0 gap-1.5">
        {hasNode(label) ? (
          <Label
            htmlFor={id}
            className={
              isDisabled === true ? "cursor-not-allowed opacity-70" : undefined
            }
          >
            {label}
            {optional === true ? (
              <span className="font-normal text-muted-foreground">
                {" "}
                (optional)
              </span>
            ) : null}
          </Label>
        ) : null}
        <div
          data-slot="field-control"
          className="grid min-w-0 max-w-(--gui-measure-form) gap-1.5"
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
