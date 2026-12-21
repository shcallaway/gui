import * as React from "react";

import { Page, type PageProps } from "./page";

/**
 * The settings template (shadcn's settings pattern): header, then one
 * SettingsSection per topic, stacked at form width.
 */
const SettingsPage = React.forwardRef<HTMLDivElement, PageProps>(
  ({ children, ...props }, ref) => (
    <Page ref={ref} {...props}>
      <div
        data-slot="settings"
        className="flex min-w-0 max-w-2xl flex-col gap-8"
      >
        {children}
      </div>
    </Page>
  ),
);
SettingsPage.displayName = "SettingsPage";

export { SettingsPage };
