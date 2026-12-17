import { DrawCanvas } from "./DrawCanvas";
import { Lamp } from "./Lamp";
import { RoomLabel } from "./RoomLabel";

/**
 * Gallery IV: Your Line. The emotion is "I made that".
 * A worktable under one lamp: a loose sheet of paper and a cone left beside
 * it. Whatever the visitor draws goes on dark like wet paste and stains to
 * maroon over a second and a half.
 */
export function DrawAlong() {
  return (
    <section className="draw-room grain" data-tone="dark" aria-labelledby="draw-title">
      <Lamp x="64%" spread="56vw" />
      <div className="draw-head" data-reveal>
        <RoomLabel no="IV" name="Your Line" tone="dark" />
        <h2 id="draw-title" className="t-display draw-title">
          Leave a line on the paper.
        </h2>
        <p className="draw-standfirst">
          It goes on dark, like wet paste, and stains as you watch. Draw
          anything. A name, a vine, a nervous scribble before a wedding.
        </p>
        <p className="draw-cta">
          <span>Imagine it on your hands, drawn properly.</span>
          <a href="#enquire" className="t-placard draw-cta-link" data-cursor="Book">
            Book your date <span aria-hidden="true">→</span>
          </a>
        </p>
      </div>
      <div className="draw-table" data-reveal>
        <div className="draw-sheet">
          <DrawCanvas />
        </div>
        <span className="draw-cone" aria-hidden="true">
          <span className="draw-cone-body" />
        </span>
      </div>
    </section>
  );
}
