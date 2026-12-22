import * as React from "react";

/**
 * Children for a list that is rebuilt from props each render and never
 * reordered or edited in place, where the entries have no id and may repeat.
 * React tracks each child by its position, which is exactly the identity such a
 * list has; `Children.toArray` assigns those keys, so no call site needs one.
 */
export function positional<T>(
  items: readonly T[],
  render: (item: T, position: number) => React.ReactNode,
): React.ReactNode[] {
  return React.Children.toArray(items.map(render));
}
