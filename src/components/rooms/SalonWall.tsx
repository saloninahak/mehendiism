import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { works } from "@/content/works";
import { ArtFor } from "../motifs/Motifs";
import { RoomLabel } from "./RoomLabel";

/**
 * Gallery X: The Salon Wall. The emotion is "it keeps going": new work
 * every week. A salon-style hang, frames of different sizes, that links to
 * Instagram. Swap the studies for real posts when the feed is connected.
 */
const hang = [
  { w: works[0], size: "l" },
  { w: works[2], size: "s" },
  { w: works[5], size: "t" },
  { w: works[3], size: "m" },
  { w: works[1], size: "t" },
  { w: works[4], size: "s" },
];

export function SalonWall() {
  return (
    <section className="salon-room grain" data-tone="light" aria-labelledby="salon-title">
      <header className="salon-head" data-reveal>
        <RoomLabel no="IX" name="The Salon Wall" />
        <h2 id="salon-title" className="t-display salon-title">
          New work goes up every week.
        </h2>
        <a
          href={`https://instagram.com/${site.instagram}`}
          className="t-placard salon-link"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Follow"
        >
          @{site.instagram} on Instagram <span aria-hidden="true">↗</span>
        </a>
      </header>
      <div className="salon-hang">
        {hang.map(({ w, size }, i) => (
          <a
            key={w.slug}
            href={`https://instagram.com/${site.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`salon-frame salon-${size}`}
            style={{ "--d": `${i * 70}ms` } as CSSProperties}
            data-reveal
            data-cursor="Follow"
            aria-label={`${w.feeling}, on Instagram`}
          >
            <span className="frame">
              <span className="mat">
                <ArtFor art={w.art} />
              </span>
            </span>
          </a>
        ))}
      </div>
      <div className="room-floor room-floor-light" aria-hidden="true" />
    </section>
  );
}
