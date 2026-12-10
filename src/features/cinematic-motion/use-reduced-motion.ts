"use client";

import { useSyncExternalStore } from "react";

export const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribe(update: () => void) {
  const preference = window.matchMedia?.(reducedMotionQuery);
  if (!preference) return () => {};
  preference.addEventListener("change", update);
  return () => preference.removeEventListener("change", update);
}

const getSnapshot = () =>
  window.matchMedia?.(reducedMotionQuery).matches ?? true;
const getServerSnapshot = () => true;

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
