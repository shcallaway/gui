import * as React from "react";

import { useIsTopLevelRoute } from "../lib/app-route";
import { Page, type PageProps } from "./page";
import { PageState, type PageStateProps } from "./page-state";
import { PageTop, type PageTopProps } from "./page-top";

interface AppPageProps
  extends Omit<PageProps, "archetype" | "size" | "width" | "title">,
    Pick<
      PageTopProps,
      | "breadcrumbs"
      | "linkAs"
      | "title"
      | "description"
      | "actions"
      | "meta"
      | "tabs"
      | "lead"
    >,
    Pick<PageStateProps, "status" | "error" | "onRetry"> {}

/**
 * The signed-in page template: a linked breadcrumb, a title block with
 * actions, optional tabs, then the body, all on one rhythm. `layout="full"`
 * lifts the width cap for data pages (pair it with `AppFrame width="full"`).
 * While `status` is `loading` or `error` the body is replaced by the shared
 * state. With none of the header props it renders exactly the `app`
 * archetype of `Page`, which is what it was before it became a template.
 */
const AppPage = React.forwardRef<HTMLElement, AppPageProps>(
  (
    {
      breadcrumbs: trail,
      linkAs,
      title,
      description,
      actions,
      meta,
      tabs,
      lead,
      status,
      error,
      onRetry,
      rhythm,
      children,
      ...props
    },
    ref,
  ) => {
    const breadcrumbs = useIsTopLevelRoute() ? undefined : trail;
    const hasTop =
      breadcrumbs?.length ||
      title != null ||
      description != null ||
      actions ||
      meta ||
      tabs ||
      lead;
    if (!hasTop && !status) {
      return (
        <Page ref={ref} {...props} rhythm={rhythm ?? "compact"} archetype="app">
          {children}
        </Page>
      );
    }
    return (
      <Page ref={ref} {...props} rhythm={rhythm ?? "compact"} archetype="app">
        {hasTop ? (
          <PageTop
            breadcrumbs={breadcrumbs}
            linkAs={linkAs}
            title={title}
            description={description}
            actions={actions}
            meta={meta}
            tabs={tabs}
            lead={lead}
          />
        ) : null}
        <PageState
          rhythm={rhythm ?? "compact"}
          status={status}
          error={error}
          onRetry={onRetry}
        >
          {children}
        </PageState>
      </Page>
    );
  },
);
AppPage.displayName = "AppPage";

export { AppPage };
export type { AppPageProps };
