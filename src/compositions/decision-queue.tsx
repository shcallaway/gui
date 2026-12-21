import * as React from "react";

import { ActionBar } from "../components/action-bar";
import { ActionMessage } from "../components/action-message";
import {
  DataList,
  DataListItem,
  ListRow,
  ListRowContent,
  ListRowMeta,
  ListRowTitle,
} from "../components/list-row";
import { isUserCancel, messageOf } from "../lib/action";
import { cn } from "../lib/utils";
import { Button } from "../primitives/button";
import { Checkbox } from "../primitives/checkbox";

/** One decision a person can make on a queued item, e.g. Deny or Approve. */
interface QueueDecision {
  /** Stable id handed back to `onDecide`, e.g. `"approve"`. */
  id: string;
  /** Button text for one item: "Approve". */
  label: string;
  /** Button text for a selection; defaults to `${label} ${count}`. */
  bulkLabel?: (count: number) => string;
  /** The one filled button, rendered last. Exactly one decision is primary. */
  primary?: boolean;
}

/** One thing waiting for a decision. */
interface QueueItem {
  id: string;
  /** What it is, in the person's words: the operation or the batch title. */
  title: React.ReactNode;
  /** Up to two short Badges beside the title (kind, a requirement). */
  badges?: React.ReactNode;
  /** The one secondary line: where it comes from, who asked, when. No raw ids. */
  meta?: React.ReactNode;
  /** The item's own page. With `linkAs` it is handed over as `to`. */
  href?: string;
  /**
   * Why the primary decision is unavailable for this item, with the way out
   * ("Needs a passkey · Add one"). Shown beside the actions; the other
   * decisions still work.
   */
  blockedReason?: React.ReactNode;
}

interface DecisionQueueProps extends Omit<
  React.ComponentProps<"section">,
  "children"
> {
  /** Accessible name of the queue, e.g. "Waiting for you". */
  label: string;
  items: QueueItem[];
  /** In display order; the primary one is moved last. Usually Deny, Approve. */
  decisions: QueueDecision[];
  /**
   * Runs a decision on one item or a selection. Resolve with an outcome line
   * to show as a notice ("3 approved, 1 expired"), or nothing. A rejection
   * shows as an error, except when the person cancelled a prompt
   * (`NotAllowedError`/`AbortError`), which shows nothing.
   */
  onDecide: (decision: string, itemIds: string[]) => Promise<React.ReactNode>;
  /** The state that governs the queue (a mode, a running window): a `StatusLine`. */
  status?: React.ReactNode;
  /** Shown instead of the rows when nothing is waiting. */
  empty?: React.ReactNode;
  /** Renders each item link, e.g. React Router's `Link` (gets `to`). */
  linkAs?: React.ElementType;
  /** Most items one bulk decision may carry. */
  maxSelection?: number;
}

type Busy = { decision: string; ids: string[] } | null;

function orderDecisions(decisions: QueueDecision[]) {
  return [
    ...decisions.filter((d) => !d.primary),
    ...decisions.filter((d) => d.primary),
  ];
}

/**
 * The pattern for anything that waits for a person's yes or no: approvals,
 * reviews, invitations. Each row carries its own decisions, so one item is
 * one tap. Selection and bulk decisions appear only when two or more items
 * wait; on a phone the bulk bar sits in the thumb zone. A status line above
 * the rows says what mode the queue is in. Results show under the controls
 * that ran them; a cancelled prompt shows nothing.
 */
function DecisionQueue({
  label,
  items,
  decisions,
  onDecide,
  status,
  empty,
  linkAs: LinkAs,
  maxSelection = 100,
  className,
  ...props
}: DecisionQueueProps) {
  const queueId = React.useId();
  const ordered = orderDecisions(decisions);
  const [picked, setPicked] = React.useState<Set<string>>(new Set());
  const [busy, setBusy] = React.useState<Busy>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [notice, setNotice] = React.useState<React.ReactNode>(null);
  const bulk = items.length >= 2;
  const selected = bulk ? items.filter((item) => picked.has(item.id)) : [];
  const selectable = items.slice(0, maxSelection);
  const allPicked =
    selectable.length > 0 && selectable.every((item) => picked.has(item.id));
  const selectionBlocked = selected.some((item) => item.blockedReason);

  async function decide(decision: string, ids: string[]) {
    setBusy({ decision, ids });
    setError(null);
    setNotice(null);
    try {
      const outcome = await onDecide(decision, ids);
      if (outcome) setNotice(outcome);
      setPicked((current) => {
        const next = new Set(current);
        for (const id of ids) next.delete(id);
        return next;
      });
    } catch (err) {
      if (!isUserCancel(err)) setError(messageOf(err));
    } finally {
      setBusy(null);
    }
  }

  const toggle = (id: string, on: boolean) =>
    setPicked((current) => {
      const next = new Set(current);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });

  return (
    <section
      aria-label={label}
      data-slot="decision-queue"
      className={cn("flex min-w-0 flex-col gap-3", className)}
      {...props}
    >
      {status ? <div data-slot="decision-queue-status">{status}</div> : null}
      {items.length === 0 ? (
        empty
      ) : (
        <>
          {bulk ? (
            <div
              data-slot="decision-queue-selection"
              className="flex min-h-8 min-w-0 items-center justify-between gap-3 px-4"
            >
              <label className="flex items-center gap-3 text-ui text-muted-foreground">
                <Checkbox
                  aria-label={
                    items.length > maxSelection
                      ? `Select first ${maxSelection} of ${items.length}`
                      : `Select all ${items.length}`
                  }
                  checked={
                    allPicked
                      ? true
                      : selected.length > 0
                        ? "indeterminate"
                        : false
                  }
                  onCheckedChange={(value) =>
                    setPicked(
                      value === true
                        ? new Set(selectable.map((item) => item.id))
                        : new Set(),
                    )
                  }
                />
                {selected.length > 0
                  ? `${selected.length} selected`
                  : items.length > maxSelection
                    ? `Select first ${maxSelection} of ${items.length}`
                    : `Select all ${items.length}`}
              </label>
              {selected.length > 0 ? (
                <ActionBar pinned className="sm:justify-end">
                  {ordered.map((decision) => (
                    <Button
                      key={decision.id}
                      size="sm"
                      variant={decision.primary ? "default" : "outline"}
                      loading={
                        busy?.decision === decision.id && busy.ids.length > 1
                      }
                      disabled={
                        busy !== null ||
                        (decision.primary === true && selectionBlocked)
                      }
                      onClick={() =>
                        void decide(
                          decision.id,
                          selected.map((item) => item.id),
                        )
                      }
                    >
                      {decision.bulkLabel?.(selected.length) ??
                        `${decision.label} ${selected.length}`}
                    </Button>
                  ))}
                </ActionBar>
              ) : null}
            </div>
          ) : null}
          <DataList>
            {items.map((item, index) => {
              const titleId = `${queueId}-item-${index}`;
              const selectId = `${titleId}-select`;
              const reasonId = `${titleId}-reason`;
              const checked = picked.has(item.id);
              const rowBusy = busy?.ids.includes(item.id) ?? false;
              const link = item.href ? (
                LinkAs ? (
                  <LinkAs
                    to={item.href}
                    href={item.href}
                    className="min-w-0 break-words font-medium text-foreground no-underline hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    {item.title}
                  </LinkAs>
                ) : (
                  <a
                    href={item.href}
                    className="min-w-0 break-words font-medium text-foreground no-underline hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    {item.title}
                  </a>
                )
              ) : (
                <span className="min-w-0 break-words font-medium">
                  {item.title}
                </span>
              );
              return (
                <DataListItem key={item.id}>
                  <ListRow
                    interactive={false}
                    active={checked}
                    className={cn(
                      "py-2.5",
                      bulk &&
                        "grid-cols-[auto_minmax(0,1fr)] sm:grid-cols-[auto_minmax(0,1fr)_auto]",
                    )}
                  >
                    {bulk ? (
                      <>
                        <span id={selectId} className="sr-only">
                          Select
                        </span>
                        <Checkbox
                          checked={checked}
                          disabled={!checked && picked.size >= maxSelection}
                          onCheckedChange={(value) =>
                            toggle(item.id, value === true)
                          }
                          aria-labelledby={`${selectId} ${titleId}`}
                          className="row-span-2 self-start mt-0.5 sm:row-span-1 sm:self-center sm:mt-0"
                        />
                      </>
                    ) : null}
                    <ListRowContent>
                      <ListRowTitle className="flex-wrap sm:flex-nowrap">
                        <span id={titleId} className="contents">
                          {link}
                        </span>
                        {item.badges}
                      </ListRowTitle>
                      {item.meta ? (
                        <ListRowMeta className="whitespace-normal break-words">
                          {item.meta}
                        </ListRowMeta>
                      ) : null}
                    </ListRowContent>
                    <div
                      data-slot="decision-queue-actions"
                      className={cn(
                        "flex min-w-0 flex-wrap items-center justify-end gap-2",
                        bulk && "col-start-2 sm:col-start-auto",
                      )}
                    >
                      {item.blockedReason ? (
                        <span
                          id={reasonId}
                          className="min-w-0 text-xs text-muted-foreground"
                        >
                          {item.blockedReason}
                        </span>
                      ) : null}
                      {ordered.map((decision) => (
                        <Button
                          key={decision.id}
                          id={`${titleId}-${decision.id}`}
                          aria-labelledby={`${titleId}-${decision.id} ${titleId}`}
                          aria-describedby={
                            decision.primary && item.blockedReason
                              ? reasonId
                              : undefined
                          }
                          size="sm"
                          variant={decision.primary ? "default" : "outline"}
                          loading={
                            rowBusy &&
                            busy?.decision === decision.id &&
                            busy.ids.length === 1
                          }
                          disabled={
                            busy !== null ||
                            (decision.primary === true &&
                              Boolean(item.blockedReason))
                          }
                          onClick={() => void decide(decision.id, [item.id])}
                        >
                          {decision.label}
                        </Button>
                      ))}
                    </div>
                  </ListRow>
                </DataListItem>
              );
            })}
          </DataList>
          <ActionMessage tone="error">{error}</ActionMessage>
          <ActionMessage tone="notice">{notice}</ActionMessage>
        </>
      )}
    </section>
  );
}

export { DecisionQueue };
export type { DecisionQueueProps, QueueDecision, QueueItem };
