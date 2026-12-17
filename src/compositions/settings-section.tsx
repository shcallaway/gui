import * as React from "react";

import { cn } from "../lib/utils";
import { SectionHeader } from "./section-header";

interface SettingsSectionProps
  extends Omit<React.ComponentProps<"section">, "title"> {
  title: React.ReactNode;
  /** Only when it says what the heading does not. */
  description?: React.ReactNode;
}

/**
 * One group of settings: its heading, then its fields, lists and actions,
 * stacked at every width. This is the only settings anatomy; fields cap
 * themselves at form width, lists fill the frame. Drop several into an AppPage.
 */
const SettingsSection = React.forwardRef<HTMLElement, SettingsSectionProps>(
  ({ className, title, description, children, ...props }, ref) => (
    <section
      ref={ref}
      data-slot="settings-section"
      className={cn(
        "grid min-w-0 gap-3",
        className,
      )}
      {...props}
    >
      <SectionHeader title={title} description={description} />
      <div data-slot="settings-section-body" className="min-w-0 space-y-4">
        {children}
      </div>
    </section>
  ),
);
SettingsSection.displayName = "SettingsSection";

export { SettingsSection };
export type { SettingsSectionProps };
