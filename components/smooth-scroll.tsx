"use client";

import { useEffect } from "react";
import Lenis from "lenis";

let instance: Lenis | null = null;
/** The page's Lenis instance, so overlays can pause scrolling. */
export const getLenis = () => instance;

/** Buttery page scroll. Turns itself off for prefers-reduced-motion. */
export function SmoothScroll() {
  useEffect(() => {
    // People who ask their device for less motion get normal scrolling.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      anchors: { offset: -88 },
    });
    instance = lenis;
    return () => {
      lenis.destroy();
      instance = null;
    };
  }, []);
  return null;
}
