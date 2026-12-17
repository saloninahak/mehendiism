"use client";

import { useEffect, useRef } from "react";

/**
 * Desktop only (fine pointer, motion allowed). A henna-cone dot that trails
 * the pointer, opens into a label over [data-cursor] ("View", "Book"...),
 * pulls [data-magnetic] buttons a few pixels toward it, and drives the
 * macro zoom on [data-macro] artworks (--mx/--my).
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = dot.current;
    const lab = label.current;
    if (!el || !lab) return;
    document.documentElement.classList.add("has-cursor");
    // Stay hidden until the pointer actually moves, so the dot never sits at 0,0.
    el.classList.add("is-away");
    let seen = false;

    let x = innerWidth / 2;
    let y = innerHeight / 2;
    let cx = x;
    let cy = y;
    let raf = 0;
    let magnet: HTMLElement | null = null;

    const loop = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(loop) : 0;
    };

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!seen) {
        seen = true;
        cx = x;
        cy = y;
        el.classList.remove("is-away");
      }
      if (!raf) raf = requestAnimationFrame(loop);
      const t = e.target as Element | null;
      const hit = t?.closest<HTMLElement>("[data-cursor]");
      const text = hit?.dataset.cursor ?? "";
      if (lab.textContent !== text) lab.textContent = text;
      el.classList.toggle("is-label", Boolean(text));

      const m = t?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (magnet && magnet !== m) magnet.style.translate = "";
      magnet = m;
      if (m) {
        const r = m.getBoundingClientRect();
        const dx = (x - (r.left + r.width / 2)) * 0.18;
        const dy = (y - (r.top + r.height / 2)) * 0.25;
        m.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      }

      const mac = t?.closest<HTMLElement>("[data-macro]");
      if (mac) {
        const r = mac.getBoundingClientRect();
        mac.style.setProperty("--mx", `${(((x - r.left) / r.width) * 100).toFixed(1)}%`);
        mac.style.setProperty("--my", `${(((y - r.top) / r.height) * 100).toFixed(1)}%`);
      }
    };
    const leave = () => el.classList.add("is-away");
    const enter = () => el.classList.remove("is-away");
    const down = () => el.classList.add("is-down");
    const up = () => el.classList.remove("is-down");

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <div ref={dot} className="cursor" aria-hidden="true">
      <span ref={label} className="cursor-label" />
    </div>
  );
}
