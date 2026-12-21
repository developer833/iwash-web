"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Scroll-linked effects run only for visitors who have not asked for reduced motion. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const WIDE_MOTION = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

/** False on the server and during hydration, so the static layout is always the starting point. */
export function useMedia(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
