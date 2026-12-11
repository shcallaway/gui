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
 * One group of settings: its name and what it changes on the left, its
 * fields on the right (stacked on a phone). Drop several into an AppPage.
 */
const SettingsSection = React.forwardRef<HTMLElement, SettingsSectionProps>(
  ({ className, title, description, children, ...props }, ref) => (
    <section
      ref={ref}
      data-slot="settings-section"
      className={cn(
        "grid min-w-0 gap-4 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-10",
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
