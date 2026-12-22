import type { PlainProps } from "../lib/utils";
import * as React from "react";

import { cn } from "../lib/utils";

const PageSection = React.forwardRef<
  HTMLElement,
  PlainProps<"section">
>((props, ref) => (
  <section
    ref={ref}
    data-slot="page-section"
    className={cn("min-w-0 space-y-3")}
    {...props}
  />
));
PageSection.displayName = "PageSection";

export { PageSection };
