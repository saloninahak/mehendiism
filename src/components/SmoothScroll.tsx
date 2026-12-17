"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/** Lenis on native scroll, so CSS scroll-driven animations keep working. */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Touch keeps the phone's own momentum (it already feels right); wheel and
    // in-page links (Book your date, nav rooms) glide instead of jumping.
    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      anchors: { duration: 1.6 },
      allowNestedScroll: true,
    });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
  return null;
}
