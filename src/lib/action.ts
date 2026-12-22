import * as React from "react";

/**
 * True when an error only means the person stopped the action themselves:
 * they dismissed a passkey or permission prompt (`NotAllowedError`) or an
 * abort fired (`AbortError`). That is not a failure, so nothing is shown.
 */
function isUserCancel(error: unknown): boolean {
  const name =
    typeof error === "object" && error !== null && "name" in error
      ? String(error.name)
      : "";
  return name === "NotAllowedError" || name === "AbortError";
}

function messageOf(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  if (typeof error === "string" && error) return error;
  return "Something went wrong. Try again.";
}

interface ActionState {
  /** Runs the action; resolves to its result, or `undefined` if it failed or was cancelled. */
  run: () => Promise<unknown>;
  busy: boolean;
  /** A real failure, ready for `ActionMessage tone="error"`. Never set for a cancel. */
  error: string | null;
  clear: () => void;
}

/**
 * Runs one async action with the house error contract: busy while it runs, a
 * message when it fails, and nothing at all when the person cancelled it.
 */
function useAction(
  action: () => Promise<unknown>,
  { describe = messageOf }: { describe?: (error: unknown) => string } = {},
): ActionState {
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const latest = React.useRef(action);
  React.useEffect(() => {
    latest.current = action;
  });
  const run = React.useCallback(async () => {
    setBusy(true);
    setError(null);
    try {
      return await latest.current();
    } catch (err) {
      if (!isUserCancel(err)) setError(describe(err));
      return undefined;
    } finally {
      setBusy(false);
    }
  }, [describe]);
  return {
    run,
    busy,
    error,
    clear: () => {
      setError(null);
    },
  };
}

export { isUserCancel, messageOf, useAction };
export type { ActionState };
