"use client";

import { useEffect, useState } from "react";
import { bookHref } from "@/content/site";

/** Mobile-only floating pill. Appears after the hero so the hero CTA leads. */
export function FloatingCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Hidden at the Front Desk (the form is already the booking) and over the
    // drawing paper (the pill would sit on the sheet someone is drawing on).
    const desk = document.getElementById("enquire");
    const sheet = document.querySelector(".draw-sheet");
    const covers = (el: Element | null | undefined, vh: number) => {
      const r = el?.getBoundingClientRect();
      return r ? r.top < vh * 0.85 && r.bottom > vh * 0.15 : false;
    };
    let raf = 0;
    let last: boolean | null = null;
    const check = () => {
      raf = 0;
      const vh = window.innerHeight;
      const next = window.scrollY > vh * 1.8 && !covers(desk, vh) && !covers(sheet, vh);
      if (next === last) return;
      last = next;
      setShow(next);
      // Lets the nav drop its own "Book your date" on phones while this one shows.
      document.documentElement.dataset.cta = next ? "on" : "off";
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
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
