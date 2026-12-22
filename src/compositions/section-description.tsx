import type { PlainProps } from "../lib/utils";
import * as React from "react";

import { cn } from "../lib/utils";

const SectionDescription = React.forwardRef<
  HTMLParagraphElement,
  PlainProps<"p">
>((props, ref) => (
  <p
    ref={ref}
    className={cn(
      "min-w-0 max-w-(--gui-measure-reading) text-sm leading-relaxed text-muted-foreground [overflow-wrap:anywhere]",
    )}
    {...props}
  />
));
SectionDescription.displayName = "SectionDescription";

export { SectionDescription };
