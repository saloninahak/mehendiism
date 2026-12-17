"use client";

import { useEffect } from "react";

/**
 * Drives the entrance room. One passive scroll listener, one rAF write:
 *   --p    walk progress through the room, 0..1
 *   --ink  drawing progress of the work on the far wall
 * Also sets the house light from the visitor's local time (on <html>, so
 * every room shares the same hour).
 */
export function HeroEffects({ stageId }: { stageId: string }) {
  useEffect(() => {
    const stage = document.getElementById(stageId);
    const track = stage?.parentElement;
    if (!stage || !track) return;

    const h = new Date().getHours();
    document.documentElement.dataset.light =
      h >= 6 && h < 11 ? "morning" : h >= 18 || h < 6 ? "evening" : "day";

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) {
      stage.style.setProperty("--p", "0.55");
      stage.style.setProperty("--ink", "1");
      return;
    }

    // Browsers with scroll-driven animations run the walk in CSS (see
    // "ENTRANCE ROOM, SCROLL-LINKED" in globals.css). Here we only flag the
    // end of the room so the commission link becomes clickable, and never
    // touch --p, which would restyle the whole room every frame.
    const native = typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()");

    // Layout is measured once (and on real resizes), not on every frame.
    // Phones change innerHeight as the address bar slides, so only re-measure
    // when the width changes.
    let vw = window.innerWidth;
    let top = 0;
    let run = 1;
    const measure = () => {
      top = track.getBoundingClientRect().top + window.scrollY;
      run = Math.max(1, track.offsetHeight - window.innerHeight);
    };
    measure();

    // The walk eases toward the scroll position, so it glides rather than steps.
    let shown = -1;
    let end = "";
    let raf = 0;
    const write = () => {
      raf = 0;
      const goal = Math.min(1, Math.max(0, (window.scrollY - top) / run));
      if (native) {
        const e = String(goal > 0.9);
        if (e !== end) stage.dataset.end = end = e;
        return;
      }
      let p = shown < 0 ? goal : shown + (goal - shown) * 0.14;
      if (Math.abs(goal - p) < 0.0005) p = goal;
      if (p !== shown) {
        shown = p;
        const v = p.toFixed(4);
        stage.style.setProperty("--p", v);
        stage.style.setProperty("--ink", v);
        const e = String(p > 0.9);
        if (e !== end) stage.dataset.end = end = e;
      }
      if (p !== goal) raf = requestAnimationFrame(write);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(write);
    };
    const onResize = () => {
      if (window.innerWidth !== vw) {
        vw = window.innerWidth;
        measure();
      }
      onScroll();
    };
    write();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    // Fonts and images can shift the track after first paint.
    const ro = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    ro.observe(track);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [stageId]);

  return null;
}
