"use client";

import { useEffect } from "react";

/**
 * One scroll loop for the whole house.
 *  - [data-scene="sticky"]: --p = progress through a pinned scene (0..1)
 *  - [data-scene="view"]:   --p = progress of the element crossing the viewport
 *  - [data-tone="dark"]:    the nav turns paper-coloured while over it
 *  - [data-reveal]:         gets .is-in once it enters (one-time)
 * Reduced motion: scenes are held at their resting state (--p: 1).
 */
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

    let raf = 0;
    const write = () => {
      raf = 0;
      const vh = window.innerHeight;
      if (!still) {
        for (const s of scenes) {
          const r = s.getBoundingClientRect();
          if (r.bottom < -vh || r.top > vh * 2) continue;
          const p =
            s.dataset.scene === "sticky"
              ? -r.top / Math.max(1, r.height - vh)
              : (vh - r.top) / (r.height + vh);
          s.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
        }
      }
      let dark = false;
      let bare = false;
      const narrow = window.innerWidth < 768;
      for (const t of tones) {
        const r = t.getBoundingClientRect();
        if (r.top <= 40 && r.bottom >= 40) {
          // data-nav-bare: "all" or "desk" (pinned only on wider screens).
          const b = t.dataset.navBare;
          bare = b === "all" || (b === "desk" && !narrow);
          // Rooms that change shape on phones (the Walk stops pinning, the
          // viewing-room wall stacks) can declare a different tone there.
          const tone = (narrow && t.dataset.toneSm) || t.dataset.tone;
          dark = tone === "dark";
          break;
        }
      }
      root.dataset.nav = dark ? "dark" : "light";
      if (bare) root.dataset.navBare = "";
      else delete root.dataset.navBare;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(write);
    };
    write();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    console.log(
      "%cMehendiism%c\nThe Exhibition. Every line on this site was drawn on purpose.\nIf you read source for fun, you will like watching henna stain.",
      "font: 300 28px Georgia, serif; color: #5c1a22",
      "font: 12px system-ui; color: #7e2a33",
    );

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return null;
}
