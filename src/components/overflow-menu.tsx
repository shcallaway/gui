import { MoreHorizontal } from "lucide-react";
import * as React from "react";

import { BaseButton } from "../primitives/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../primitives/dropdown-menu";
import { ConfirmDialog } from "./confirm-dialog";

/** An overflow-menu item. `confirm` makes it destructive and asks first (Primer). */
interface OverflowMenuItem {
  label: string;
  onSelect: () => void;
  confirm?: {
    title: string;
    description?: string;
    confirmLabel?: string;
  };
}

function OverflowMenu({
  label,
  items,
}: {
  /** What the menu belongs to, for the accessible name ("More actions for X"). */
  label: string;
  items: OverflowMenuItem[];
}) {
  const [pending, setPending] = React.useState<OverflowMenuItem | null>(null);
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <BaseButton
            type="button"
            data-slot="overflow-trigger"
            variant="ghost"
            size="icon"
            aria-label={`More actions for ${label}`}
          >
            <MoreHorizontal />
          </BaseButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {items.map((item) => (
            <DropdownMenuItem
              key={item.label}
              {...(item.confirm ? { variant: "destructive" as const } : {})}
              onSelect={() => {
                if (item.confirm) setPending(item);
                else item.onSelect();
              }}
            >
              {item.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <ConfirmDialog
        open={pending !== null}
        onOpenChange={(open) => {
          if (!open) setPending(null);
        }}
        title={pending?.confirm?.title ?? ""}
        description={pending?.confirm?.description}
        confirmLabel={
          pending?.confirm?.confirmLabel ?? pending?.label ?? "Confirm"
        }
        destructive
        onConfirm={() => {
          pending?.onSelect();
          setPending(null);
        }}
      />
    </>
  );
}

export { OverflowMenu };
export type { OverflowMenuItem };
