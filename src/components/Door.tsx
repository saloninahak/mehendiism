"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SESSION_KEY } from "@/design/tokens";
import { Rosette } from "./motifs/Motifs";

/**
 * The door. Two tall maroon leaves with brass hairline panelling. A rosette
 * draws itself across the seam while a counter tracks real loading (fonts and
 * any img[data-critical]). Then the leaves swing inward on their hinges and
 * the room behind settles into place. Once per session; Skip or any key
 * ends it. Hidden entirely for reduced motion and no-JS.
 */
export function Door() {
  const [phase, setPhase] = useState<"load" | "open" | "gone">("load");
  const count = useRef<HTMLSpanElement>(null);

  const open = useCallback(() => {
    setPhase((p) => (p === "load" ? "open" : p));
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.door === "seen") {
      setPhase("gone");
      return;
    }
    root.classList.add("door-active");

    let ready = false;
    const MIN = 1100;
    const t0 = performance.now();
    Promise.race([
      Promise.all([
        document.fonts.ready,
        ...Array.from(document.querySelectorAll<HTMLImageElement>("img[data-critical]")).map(
          (img) => img.decode().catch(() => undefined),
        ),
      ]),
      new Promise((r) => setTimeout(r, 2400)),
    ]).then(() => {
      ready = true;
    });

    let raf = 0;
    let shown = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / MIN);
      const target = ready ? t * 100 : Math.min(90, t * 100);
      shown += (target - shown) * 0.18;
      if (count.current) count.current.textContent = String(Math.round(shown)).padStart(3, "0");
      if (ready && t >= 1 && shown > 99.4) {
        if (count.current) count.current.textContent = "100";
        setTimeout(open, 180);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("keydown", open);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", open);
    };
  }, [open]);

  useEffect(() => {
    if (phase !== "open") return;
    const root = document.documentElement;
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {}
    // Let the room start settling as the leaves begin to move.
    const settle = setTimeout(() => root.classList.remove("door-active"), 120);
    const done = setTimeout(() => {
      root.dataset.door = "seen";
      setPhase("gone");
    }, 1700);
    return () => {
      clearTimeout(settle);
      clearTimeout(done);
    };
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <div
      className={`door ${phase === "open" ? "is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Entering Mehendiism"
    >
      <div className="door-leaves">
        <div className="leaf leaf-l">
          <span className="leaf-panel" />
          <span className="leaf-panel leaf-panel-low" />
          <span className="leaf-handle" />
        </div>
        <div className="leaf leaf-r">
          <span className="leaf-panel" />
          <span className="leaf-panel leaf-panel-low" />
          <span className="leaf-handle" />
        </div>
      </div>

      <div className="door-centre">
        <Rosette live className="door-rosette" />
        {/* Wordmark stand-in. Swap for the supplied logo file. [TO CONFIRM] */}
        <p className="door-mark">Mehendiism</p>
        <p className="door-count t-placard">
          <span ref={count}>000</span>
          <span className="opacity-60"> / The Exhibition</span>
        </p>
      </div>

      <button type="button" onClick={open} className="door-skip t-placard">
        Enter
      </button>
    </div>
  );
}
