"use client";

import { useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * True when the visitor has asked their OS to reduce motion.
 *
 * This is a useSyncExternalStore subscription rather than an effect: setting
 * state from an effect trips react-hooks/set-state-in-effect, and this gives
 * a correct value on the very first client render instead of a frame of
 * animation that then gets yanked away.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    // The server can't know; assume motion is fine and correct after hydration.
    () => false,
  );
}
