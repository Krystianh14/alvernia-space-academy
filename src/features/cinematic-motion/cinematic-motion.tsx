"use client";

import { useEffect } from "react";
import { reducedMotionQuery } from "./use-reduced-motion";

export function CinematicMotion() {
  useEffect(() => {
    const preference = window.matchMedia?.(reducedMotionQuery);
    if (!preference) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    function start() {
      if (preference?.matches) {
        cleanup?.();
        cleanup = undefined;
        return;
      }
      void import("./landing-sequences").then(({ startLandingSequences }) => {
        if (!disposed && !preference.matches && !cleanup) {
          cleanup = startLandingSequences();
        }
      });
    }

    start();
    preference.addEventListener("change", start);
    return () => {
      disposed = true;
      preference.removeEventListener("change", start);
      cleanup?.();
    };
  }, []);

  return null;
}
