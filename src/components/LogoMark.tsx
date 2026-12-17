"use client";

import { useRef, useState } from "react";
import { Rosette } from "./motifs/Motifs";

/**
 * The wordmark. Hold it for a moment (long-press on a phone) and a hidden
 * rosette blooms in gold. A small reward for people who linger.
 * Wordmark is a stand-in until the supplied logo file is placed. [TO CONFIRM]
 */
export function LogoMark() {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fired = useRef(false);

  const start = () => {
    fired.current = false;
    timer.current = setTimeout(() => {
      fired.current = true;
      setOpen(true);
      setTimeout(() => setOpen(false), 2600);
    }, 650);
  };
  const cancel = () => {
    if (timer.current) clearTimeout(timer.current);
  };

  return (
    <>
      <a
        href="/"
        className="t-display logo-mark"
        aria-label="Mehendiism, home"
        onPointerDown={start}
        onPointerUp={cancel}
        onPointerLeave={cancel}
        onContextMenu={(e) => fired.current && e.preventDefault()}
        onClick={(e) => {
          if (fired.current) e.preventDefault();
        }}
      >
        Mehendiism
      </a>
      {open && (
        <div className="secret" aria-hidden="true">
          <Rosette live className="secret-rosette" />
          <p className="t-placard">You found the hidden motif</p>
        </div>
      )}
    </>
  );
}
