import { useSyncExternalStore } from "react";
import { isTickerOn, subscribeTicker } from "./preferences";

// Whether the homepage ticker is switched on. Re-renders the component
// whenever the setting changes, wherever it was changed from.
export function useShowTicker() {
  return useSyncExternalStore(subscribeTicker, isTickerOn);
}
