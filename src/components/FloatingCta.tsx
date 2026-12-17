"use client";

import { useEffect, useState } from "react";
import { bookHref } from "@/content/site";

/** Mobile-only floating pill. Appears after the hero so the hero CTA leads. */
export function FloatingCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Hidden at the Front Desk: the form is already the booking, and the pill
    // would sit on top of its fields.
    const desk = document.getElementById("enquire");
    const onScroll = () => {
      const vh = window.innerHeight;
      const r = desk?.getBoundingClientRect();
      const atDesk = r ? r.top < vh * 0.85 && r.bottom > vh * 0.15 : false;
      setShow(window.scrollY > vh * 1.8 && !atDesk);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={bookHref}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`t-placard fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-50 inline-flex min-h-12 -translate-x-1/2 items-center rounded-[2px] bg-maroon-700 px-7 text-paper-50 shadow-[0_8px_30px_-8px_rgba(58,15,20,0.6)] transition-[opacity,transform] duration-[var(--dur-bloom)] ease-[var(--ease-ink)] md:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      Book your date
    </a>
  );
}
