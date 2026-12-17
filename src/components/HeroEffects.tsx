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

    let raf = 0;
    const write = () => {
      raf = 0;
      const run = track.offsetHeight - window.innerHeight;
      const y = window.scrollY - track.offsetTop;
      const p = Math.min(1, Math.max(0, y / run));
      stage.style.setProperty("--p", p.toFixed(4));
      stage.style.setProperty("--ink", p.toFixed(4));
      stage.dataset.end = String(p > 0.9);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(write);
    };
    write();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [stageId]);

  return null;
}
