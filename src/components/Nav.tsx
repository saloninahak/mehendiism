import { bookHref } from "@/content/site";
import { LogoMark } from "./LogoMark";

/** Quiet nav: wordmark left, a few rooms, one small pill. Colour follows the room. */
export function Nav() {
  return (
    <header className="site-nav fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-6 px-[var(--gutter)] pt-[max(1rem,env(safe-area-inset-top))] pb-4">
      <LogoMark />
      <nav aria-label="Rooms" className="nav-rooms t-placard hidden lg:flex">
        <a href="#gallery">The Walk</a>
        <a href="#studio">Studio</a>
        <a href="#collections">Bridal</a>
        <a href="#artist">The Artist</a>
      </nav>
      <a
        href={bookHref}
        className="nav-pill t-placard inline-flex min-h-11 items-center rounded-full px-5"
        data-magnetic
        data-cursor="Book"
      >
        <span>Book your date</span>
      </a>
    </header>
  );
}
