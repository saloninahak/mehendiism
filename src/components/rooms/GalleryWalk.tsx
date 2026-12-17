import type { CSSProperties } from "react";
import { works } from "@/content/works";
import { ArtFor } from "../motifs/Motifs";
import { RoomLabel } from "./RoomLabel";

/**
 * Gallery III: The Walk. Six moments, hung along one long wall.
 * Desktop: the corridor is pinned and the wall slides past as you scroll,
 * frames riding slightly ahead of the wall for depth. Phone: the same wall,
 * swiped with the thumb, one work per screen.
 * Each frame opens its viewing room; the frame itself travels there via the
 * View Transitions API.
 */
export function GalleryWalk() {
  return (
    <section
      id="gallery"
      className="walk-track"
      data-scene="sticky"
      data-tone="dark"
      data-tone-sm="light"
      data-nav-bare="desk"
      aria-labelledby="walk-title"
      style={{ "--n": works.length } as CSSProperties}
    >
      <div className="walk-stage">
        <div className="walk-ceiling" aria-hidden="true" />
        <div className="walk-rail">
          <div className="walk-intro">
            <RoomLabel no="III" name="The Walk" />
            <h2 id="walk-title" className="t-display walk-title">
              Six moments
              <br />
              <em>people remember</em>
              <br />
              for the rest of their lives.
            </h2>
            <p className="walk-standfirst">
              Nobody remembers the motif. They remember who was holding their
              hand while it dried. Each work here is hung for the moment it
              belongs to.
            </p>
            <p className="t-placard walk-hint">
              <span className="walk-hint-line" aria-hidden="true" />
              <span className="hidden md:inline">Keep scrolling to walk</span>
              <span className="md:hidden">Swipe along the wall</span>
            </p>
          </div>

          {works.map((w, i) => (
            <article
              key={w.slug}
              className="exhibit"
              style={{ "--k": i } as CSSProperties}
              aria-labelledby={`ex-${w.slug}`}
            >
              <a
                href={`/works/${w.slug}`}
                className="exhibit-link"
                data-cursor="View"
                aria-label={`No. ${w.no}, ${w.feeling}. Enter the viewing room`}
              >
                <div className="exhibit-pool" aria-hidden="true" />
                <div className="frame exhibit-frame">
                  <div
                    className="mat exhibit-mat"
                    data-macro
                    style={{ viewTransitionName: `work-${w.slug}` } as CSSProperties}
                  >
                    <div className="macro">
                      <ArtFor art={w.art} />
                    </div>
                  </div>
                </div>
              </a>
              <div className="exhibit-placard">
                <p className="exhibit-no">No. {w.no}</p>
                <h3 id={`ex-${w.slug}`} className="t-display exhibit-feeling">
                  {w.feeling}
                </h3>
                <p className="exhibit-moment">{w.moment}</p>
                <p className="exhibit-meta">
                  {w.title} <span aria-hidden="true">·</span>{" "}
                  <span lang="hi" className="font-deva">
                    {w.motifHi}
                  </span>{" "}
                  <span aria-hidden="true">·</span> Henna on paper, study
                </p>
                <a href={`/works/${w.slug}`} className="exhibit-enter t-placard">
                  Enter the viewing room <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}

          <div className="walk-end">
            <p className="t-display walk-end-line">
              Your moment is
              <br />
              <em>not on this wall yet.</em>
            </p>
            <a href="/#enquire" className="btn-maroon" data-magnetic data-cursor="Book">
              Commission a piece
            </a>
          </div>
        </div>
        <div className="walk-floor" aria-hidden="true" />
      </div>
    </section>
  );
}
