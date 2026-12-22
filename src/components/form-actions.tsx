import { BaseButton } from "../primitives/button";
import { OverflowMenu, type OverflowMenuItem } from "./overflow-menu";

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
  /**
   * Destructive or rare actions ("Remove policy", "Turn off"). They go in a "…"
   * menu at the start of the row and always confirm; they never sit next to
   * Save as buttons (Primer danger-zone guidance).
   */
  menu?: OverflowMenuItem[];
  /** Names the thing for the menu's accessible label. */
  menuLabel?: string;
}

/**
 * The one form-actions slot, the same in pages, sheets and dialogs (Primer:
 * primary last). On a phone the buttons stack full width with the primary on
 * top; from `sm` they sit in one row aligned to the end, Cancel then primary,
 * with the "…" menu pushed to the start. There is no other layout to pick.
 */
function FormActions({
  submitLabel,
  onSubmit,
  form,
  submitting = false,
  submitDisabled = false,
  onCancel,
  menu,
  menuLabel = "this form",
}: FormActionsProps) {
  const hasMenu = menu !== undefined && menu.length > 0;
  return (
    <div
      data-slot="form-actions"
      className="flex min-w-0 flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end max-sm:[&_button:not([data-slot=overflow-trigger])]:w-full"
    >
      {hasMenu ? (
        <div className="max-sm:self-start sm:mr-auto">
          <OverflowMenu label={menuLabel} items={menu} />
        </div>
      ) : null}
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
