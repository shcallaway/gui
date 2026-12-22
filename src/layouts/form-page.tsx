import * as React from "react";

import { Page, type PageProps } from "./page";

/**
 * The form template: header, then one form (create and
 * edit screens). One primary action per form, in its footer.
 */
const FormPage = React.forwardRef<HTMLDivElement, PageProps>(
  ({ children, ...props }, ref) => (
    <Page ref={ref} {...props}>
      <div data-slot="form" className="flex min-w-0 flex-col gap-6">
        {children}
      </div>
    </Page>
  ),
);
FormPage.displayName = "FormPage";

export { FormPage };
