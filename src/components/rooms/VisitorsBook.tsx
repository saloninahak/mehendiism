import type { CSSProperties } from "react";
import { entries } from "@/content/guestbook";
import { Lamp } from "./Lamp";
import { RoomLabel } from "./RoomLabel";

/**
 * Gallery VIII: The Visitor's Book. The emotion is memory.
 * An open guestbook on a lectern, entries in different hands, and a last
 * ruled line left empty for the visitor.
 */
export function VisitorsBook() {
  const left = entries.slice(0, 2);
  const right = entries.slice(2);
  const anySample = entries.some((e) => e.sample);

  const Entry = ({ e, i }: { e: (typeof entries)[number]; i: number }) => (
    <li className="entry" style={{ "--tilt": `${(i % 2 ? 0.6 : -0.5)}deg` } as CSSProperties}>
      <p className="entry-text">{e.text}</p>
      <p className="entry-by">
        {e.by}
        {e.sample && <span className="entry-sample">Sample</span>}
      </p>
    </li>
  );

  return (
    <section className="book-room grain" data-tone="dark" aria-labelledby="book-title">
      <Lamp x="50%" spread="70vw" />
      <div className="room-floor" aria-hidden="true" />
      <header className="book-head" data-reveal>
        <RoomLabel no="VIII" name="The Visitor's Book" tone="dark" />
        <h2 id="book-title" className="t-display book-title">
          What people wrote on the way out.
        </h2>
      </header>

      <div className="book-stand" data-reveal>
      <div className="book">
        <div className="book-page book-left">
          <p className="book-folio t-placard">Mehendiism · Visitors</p>
          <ul>
            {left.map((e, i) => (
              <Entry key={e.text} e={e} i={i} />
            ))}
          </ul>
        </div>
        <div className="book-spine" aria-hidden="true" />
        <div className="book-page book-right">
          <ul>
            {right.map((e, i) => (
              <Entry key={e.text} e={e} i={i + 1} />
            ))}
          </ul>
          <div className="entry entry-empty">
            <p className="entry-text">Your entry, after your day.</p>
            <span className="entry-rule" aria-hidden="true" />
          </div>
          <span className="book-pen" aria-hidden="true" />
        </div>
        <span className="book-ribbon" aria-hidden="true" />
      </div>
      <div className="book-ledge" aria-hidden="true" />
      </div>
      {anySample && (
        <p className="book-note">
          Sample entries, shown for tone. Real words from clients, with their permission, will replace them.
        </p>
      )}
    </section>
  );
}
