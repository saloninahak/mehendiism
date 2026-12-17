"use client";

import { useEffect } from "react";

/**
 * One scroll loop for the whole house.
 *  - [data-scene="sticky"]: --p = progress through a pinned scene (0..1)
 *  - [data-scene="view"]:   --p = progress of the element crossing the viewport
 *  - [data-tone="dark"]:    the nav turns paper-coloured while over it
 *  - [data-reveal]:         gets .is-in once it enters (one-time)
 * Reduced motion: scenes are held at their resting state (--p: 1).
 *
 * Smoothness: --p eases toward the scroll position instead of jumping with
 * it, so a flick on a phone reads as weight, not stutter. All layout reads
 * happen before any style writes in a frame, and unchanged values are not
 * rewritten, so the browser never has to lay out twice.
 */
const EASE = 0.14; // share of the remaining distance covered per frame
const EPS = 0.0005;

export function SceneDriver() {
  useEffect(() => {
    const root = document.documentElement;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
    const tones = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]"));

    if (still) for (const s of scenes) s.style.setProperty("--p", "1");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    for (const el of document.querySelectorAll("[data-reveal]")) io.observe(el);

    // Phones resize innerHeight as the address bar slides; only take a new
    // height when the width changes too (rotation, real resize).
    let vh = window.innerHeight;
    let vw = window.innerWidth;

    const target = new Map<HTMLElement, number>();
    const shown = new Map<HTMLElement, number>();
    let nav = "";
    let bareNow = false;

    let raf = 0;
    const frame = () => {
      raf = 0;

      // Reads.
      if (!still) {
        for (const s of scenes) {
          const r = s.getBoundingClientRect();
          if (r.bottom < -vh || r.top > vh * 2) continue;
          const p =
            s.dataset.scene === "sticky"
              ? -r.top / Math.max(1, r.height - vh)
              : (vh - r.top) / (r.height + vh);
          target.set(s, Math.min(1, Math.max(0, p)));
        }
      }
      let dark = false;
      let bare = false;
      const narrow = vw < 768;
      for (const t of tones) {
        const r = t.getBoundingClientRect();
        if (r.top <= 40 && r.bottom >= 40) {
          // data-nav-bare: "all" or "desk" (pinned only on wider screens).
          const b = t.dataset.navBare;
          bare = b === "all" || (b === "desk" && !narrow);
          const tone = (narrow && t.dataset.toneSm) || t.dataset.tone;
          dark = tone === "dark";
          break;
        }
      }

      // Writes.
      let moving = false;
      for (const [s, goal] of target) {
        const from = shown.get(s);
        let next = from === undefined ? goal : from + (goal - from) * EASE;
        if (Math.abs(goal - next) < EPS) next = goal;
        else moving = true;
        if (next !== from) {
          shown.set(s, next);
          s.style.setProperty("--p", next.toFixed(4));
        }
      }
      const n = dark ? "dark" : "light";
      if (n !== nav) {
        nav = n;
        root.dataset.nav = n;
      }
      if (bare !== bareNow) {
        bareNow = bare;
        if (bare) root.dataset.navBare = "";
        else delete root.dataset.navBare;
      }

      if (moving) raf = requestAnimationFrame(frame);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onResize = () => {
      if (window.innerWidth !== vw) {
        vw = window.innerWidth;
        vh = window.innerHeight;
      }
      onScroll();
    };
    frame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    console.log(
      "%cMehendiism%c\nThe Exhibition. Every line on this site was drawn on purpose.\nIf you read source for fun, you will like watching henna stain.",
      "font: 300 28px Georgia, serif; color: #5c1a22",
      "font: 12px system-ui; color: #7e2a33",
    );

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return null;
}
