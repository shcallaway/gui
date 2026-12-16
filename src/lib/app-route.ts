import { createContext, useContext, useSyncExternalStore } from "react";

const AppRouteContext = createContext<{
  currentPath?: string;
  destinations: string[];
} | null>(null);

const subscribe = () => () => {};
const browserPath = () => window.location.pathname;
const serverPath = () => undefined;
const normalize = (path: string) => path.replace(/\/+$/, "") || "/";

function useIsTopLevelRoute() {
  const route = useContext(AppRouteContext);
  // Read on render, not as navigation state. A router's render is the trigger;
  // currentPath lets routers with a different location supply their own value.
  const pathname = useSyncExternalStore(subscribe, browserPath, serverPath);
  const current = route?.currentPath ?? pathname;
  return (
    current != null &&
    route?.destinations.some((destination) => {
      if (!destination.startsWith("/") || destination.startsWith("//"))
        return false;
      return normalize(destination.split(/[?#]/, 1)[0]) === normalize(current);
    })
  );
}

export { AppRouteContext, useIsTopLevelRoute };
