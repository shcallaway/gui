import { BaseButton } from "../primitives/button";

interface FormActionsProps {
  /** The one primary action's label ("Save", "Add passkey"). */
  submitLabel: string;
  /** Omit when the surrounding `<form onSubmit>` handles it. */
  onSubmit?: () => void;
  submitting?: boolean;
  submitDisabled?: boolean;
  /** Id of the `<form>` to submit, when the actions sit outside it (a dialog footer). */
  form?: string;
  /** Adds a Cancel button before the primary one. */
  onCancel?: () => void;
}

/**
 * The one form-actions slot, the same in pages, sheets and dialogs (Primer:
 * primary last). On a phone the buttons stack full width with the primary on
 * top; from `sm` they sit in one row aligned to the end, Cancel then primary,
 * with Cancel always beside the primary action (a dialog never has Save alone).
 * The slot is as wide as a field (the one form width), so the buttons sit under
 * the inputs, not at the far edge of the page column (Polaris FormLayout,
 * Primer).
 * Destructive or rare actions are not here: they go in the page's "…" menu
 * (`Page menu`, Primer's PageHeader). There is no other layout to pick.
 */
function FormActions({
  submitLabel,
  onSubmit,
  form,
  submitting = false,
  submitDisabled = false,
  onCancel,
}: FormActionsProps) {
  return (
    <div
      data-slot="form-actions"
      className="flex w-full min-w-0 max-w-(--gui-measure-form) flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end max-sm:[&_button]:w-full"
    >
      {onCancel ? (
        <BaseButton type="button" variant="outline" onClick={onCancel}>
          Cancel
        </BaseButton>
      ) : null}
      <BaseButton
        type={onSubmit ? "button" : "submit"}
        {...(form === undefined ? {} : { form })}
        loading={submitting}
        disabled={submitDisabled}
        {...(onSubmit ? { onClick: onSubmit } : {})}
      >
        {submitLabel}
      </BaseButton>
    </div>
  );
}

export { FormActions };
export type { FormActionsProps };
