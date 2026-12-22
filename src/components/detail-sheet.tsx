import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import * as React from "react";

import { hasNode } from "../lib/present";
import type { StatusValue } from "../lib/status";
import { BaseButton } from "../primitives/button";
import { Sheet } from "../primitives/sheet";
import { StatusBadge } from "./status-badge";

interface DetailSheetProps {
  open: boolean;
  onClose: () => void;
  /** The thing's name (not its description): shown in the fixed header. */
  title: string;
  /** The thing's status, next to the name. */
  status?: StatusValue;
  /** Primary action(s) in the fixed footer, a FormActions or one Button. */
  footer?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * The one side panel (Primer's side panel, Polaris' Sheet): a fixed header
 * with the name, its status and the close button, a padded scrolling body
 * (use Facts, Alert and lists inside), and an optional fixed footer. It
 * opens from the right at one width; there is no side, width or className.
 */
function DetailSheet({
  open,
  onClose,
  title,
  status,
  footer,
  children,
}: DetailSheetProps) {
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={title}
      className="p-0 sm:w-120 overflow-hidden"
    >
      <header
        data-slot="detail-sheet-header"
        className="flex shrink-0 items-center gap-3 border-b border-border px-6 py-4"
      >
        <h2 className="min-w-0 flex-1 truncate text-base font-semibold tracking-tight">
          {title}
        </h2>
        {status === undefined ? null : <StatusBadge status={status} />}
        <DialogPrimitive.Close asChild>
          <BaseButton
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Close"
          >
            <X aria-hidden="true" />
          </BaseButton>
        </DialogPrimitive.Close>
      </header>
      <div
        data-slot="detail-sheet-body"
        className="min-h-0 flex-1 space-y-6 overflow-y-auto px-6 py-5"
      >
        {children}
      </div>
      {hasNode(footer) ? (
        <footer
          data-slot="detail-sheet-footer"
          className="shrink-0 border-t border-border px-6 py-4"
        >
          {footer}
        </footer>
      ) : null}
    </Sheet>
  );
}

export { DetailSheet };
export type { DetailSheetProps };
