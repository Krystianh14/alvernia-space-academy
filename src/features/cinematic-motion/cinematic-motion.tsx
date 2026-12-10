"use client";

import { useEffect } from "react";
import { reducedMotionQuery } from "./use-reduced-motion";

export function CinematicMotion() {
  useEffect(() => {
    const preference = window.matchMedia?.(reducedMotionQuery);
    if (!preference) return;
    let disposed = false;
    let hasScrolled = window.scrollY > 0 || Boolean(location.hash);
    let cleanup: (() => void) | undefined;

    function start() {
      if (preference?.matches) {
        cleanup?.();
        cleanup = undefined;
        return;
      }
      if (!hasScrolled) return;
      void import("./landing-sequences").then(({ startLandingSequences }) => {
        if (!disposed && !preference.matches && !cleanup) {
          cleanup = startLandingSequences();
        }
      });
    }

    function onScroll() {
      if (window.scrollY <= 0) return;
      hasScrolled = true;
      window.removeEventListener("scroll", onScroll);
      start();
    }
    if (!hasScrolled)
      window.addEventListener("scroll", onScroll, { passive: true });
    start();
    preference.addEventListener("change", start);
    return () => {
      disposed = true;
      window.removeEventListener("scroll", onScroll);
      preference.removeEventListener("change", start);
      cleanup?.();
    };
  }, []);

  return null;
}
