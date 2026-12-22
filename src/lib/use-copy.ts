import * as React from "react";

/**
 * Copy text to the clipboard and report `copied` for `resetMs` afterwards.
 * Shared by CodeBlock and CopyField so the feedback behaves the same.
 */
export function useCopy(resetMs = 1500) {
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => {
      setCopied(false);
    }, resetMs);
    return () => {
      window.clearTimeout(timer);
    };
  }, [copied, resetMs]);
  const copy = React.useCallback((text: string) => {
    void navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
    });
  }, []);
  return { copied, copy };
}
