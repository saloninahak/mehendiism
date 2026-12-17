"use client";

import { useEffect, useRef, useState } from "react";

type Pt = { x: number; y: number; t: number };

const PASTE = [74, 63, 31];
const LIFT = [181, 96, 31];
const STAIN = [92, 26, 34];
const SETTLE_MS = 1600;

function colourAt(age: number) {
  const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const c = age < 500 ? mix(PASTE, LIFT, age / 500) : mix(LIFT, STAIN, Math.min(1, (age - 500) / (SETTLE_MS - 500)));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

/**
 * The draw-along. Live strokes are redrawn each frame with a colour from
 * their age; once a stroke has settled to maroon it is baked into a second
 * canvas and never redrawn, so cost stays flat however much is drawn.
 */
export function DrawCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<"live" | "rest">("live");
  const [touched, setTouched] = useState(false);
  const clearRef = useRef<() => void>(() => {});

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if ((nav.hardwareConcurrency ?? 4) <= 2 || nav.connection?.saveData) {
      setMode("rest");
      return;
    }
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setMode("rest");
      return;
    }
    const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const baked = document.createElement("canvas");
    const bctx = baked.getContext("2d");
    if (!bctx) return;

    let dpr = 1;
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const r = canvas.getBoundingClientRect();
      const keep = document.createElement("canvas");
      keep.width = baked.width;
      keep.height = baked.height;
      keep.getContext("2d")?.drawImage(baked, 0, 0);
      for (const c of [canvas, baked]) {
        c.width = Math.round(r.width * dpr);
        c.height = Math.round(r.height * dpr);
      }
      bctx.drawImage(keep, 0, 0, baked.width, baked.height);
      draw();
    };

    let live: Pt[][] = [];
    let current: Pt[] | null = null;
    let raf = 0;

    const strokeSeg = (c: CanvasRenderingContext2D, a: Pt, b: Pt, colour: string, wet: number) => {
      c.strokeStyle = colour;
      if (wet > 0) {
        c.globalAlpha = 0.18 * wet;
        c.lineWidth = 6 * dpr;
        c.beginPath();
        c.moveTo(a.x * dpr, a.y * dpr);
        c.lineTo(b.x * dpr, b.y * dpr);
        c.stroke();
      }
      c.globalAlpha = 1;
      c.lineWidth = 2.2 * dpr;
      c.beginPath();
      c.moveTo(a.x * dpr, a.y * dpr);
      c.lineTo(b.x * dpr, b.y * dpr);
      c.stroke();
    };

    function draw() {
      raf = 0;
      if (!ctx) return;
      const now = performance.now();
      ctx.clearRect(0, 0, canvas!.width, canvas!.height);
      ctx.drawImage(baked, 0, 0);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      bctx!.lineCap = "round";
      const still: Pt[][] = [];
      for (const s of live) {
        const lastAge = now - s[s.length - 1].t;
        const settled = instant || (s !== current && lastAge > SETTLE_MS);
        const target = settled ? bctx! : ctx;
        for (let i = 1; i < s.length; i++) {
          const age = instant ? SETTLE_MS : now - s[i].t;
          strokeSeg(target, s[i - 1], s[i], colourAt(age), settled ? 0 : Math.max(0, 1 - age / 700));
        }
        if (!settled) still.push(s);
      }
      if (still.length !== live.length) {
        live = still;
        ctx.clearRect(0, 0, canvas!.width, canvas!.height);
        ctx.drawImage(baked, 0, 0);
        for (const s of live)
          for (let i = 1; i < s.length; i++) strokeSeg(ctx, s[i - 1], s[i], colourAt(now - s[i].t), Math.max(0, 1 - (now - s[i].t) / 700));
      }
      if (live.length) raf = requestAnimationFrame(draw);
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const pos = (e: PointerEvent): Pt => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() };
    };
    const down = (e: PointerEvent) => {
      canvas.setPointerCapture(e.pointerId);
      current = [pos(e)];
      live.push(current);
      setTouched(true);
      kick();
    };
    const move = (e: PointerEvent) => {
      if (!current) return;
      const evs = e.getCoalescedEvents?.() ?? [e];
      for (const ev of evs) {
        const p = pos(ev);
        const last = current[current.length - 1];
        if (Math.hypot(p.x - last.x, p.y - last.y) > 1.2) current.push(p);
      }
      kick();
    };
    const up = () => {
      if (current && current.length === 1) current.push({ ...current[0], x: current[0].x + 0.5 });
      current = null;
      kick();
    };

    clearRef.current = () => {
      live = [];
      bctx.clearRect(0, 0, baked.width, baked.height);
      setTouched(false);
      draw();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  if (mode === "rest") {
    return (
      <div className="draw-rest">
        <p className="t-display">
          The paper is resting on this device.
          <br />
          <em>Come and draw on the real thing.</em>
        </p>
      </div>
    );
  }

  return (
    <div className="draw-surface" data-cursor="Draw">
      <canvas
        ref={ref}
        className="draw-canvas"
        aria-label="Drawing paper. Draw with your finger or mouse; the line stains from green-brown to maroon."
        role="img"
      />
      {!touched && (
        <p className="draw-hint" aria-hidden="true">
          try your name here
        </p>
      )}
      <button type="button" className="draw-clear t-placard" onClick={() => clearRef.current()}>
        Fresh paper
      </button>
    </div>
  );
}
