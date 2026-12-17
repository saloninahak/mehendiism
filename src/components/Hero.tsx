import type { CSSProperties, ReactNode } from "react";
import { bookHref } from "@/content/site";
import { HeroEffects } from "./HeroEffects";
import { Jaali, Rosette, VineBand } from "./motifs/Motifs";

/**
 * Gallery I: the entrance room.
 *
 * A real 3D room built from CSS planes (no WebGL). Walls, floor and ceiling
 * are cut into segments so browsers never drop a whole wall once part of it
 * passes behind the visitor. Scrolling walks forward; the work on the far
 * wall draws itself from the centre out as the visitor approaches.
 *
 * Stand-ins: the hung works are code-generated line studies. Replace them
 * with the founder's photographs (keep the Frame wrapper). [TO CONFIRM]
 */

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Segment boundaries along the room's depth, in px from the entrance. */
const DEPTH = 2200;
const CUTS = [0, 550, 1100, 1650, DEPTH];
const spans = CUTS.slice(1).map((end, i) => ({ z: CUTS[i], len: end - CUTS[i] }));

function Seg({
  side,
  z,
  len,
  children,
  decal = false,
}: {
  side: "l" | "r" | "floor" | "ceiling";
  z: number;
  len: number;
  children?: ReactNode;
  decal?: boolean;
}) {
  return (
    <div
      className={`seg seg-${side}${decal ? " decal" : ""}`}
      style={{ "--z": z, "--len": len } as Vars}
    >
      {children}
    </div>
  );
}

function Frame({
  children,
  style,
  no,
  title,
  note,
  className = "",
}: {
  children: ReactNode;
  style?: Vars;
  no: string;
  title: string;
  note: string;
  className?: string;
}) {
  return (
    <figure className={`frame-wrap ${className}`} style={style}>
      <div className="frame">
        <div className="mat">{children}</div>
      </div>
      <figcaption className="placard">
        <span className="placard-no">{no}</span>
        <span className="placard-title">{title}</span>
        <span className="placard-note">{note}</span>
      </figcaption>
    </figure>
  );
}

/** What hangs on each wall segment, keyed by the segment's near depth. */
const leftWall: Record<number, ReactNode> = {
  0: (
    <>
      <p className="wall-title">Mehendiism</p>
      <p className="wall-sub">The Exhibition · Gallery I</p>
    </>
  ),
  1100: (
    <Frame style={{ left: "120px" }} no="No. 02" title="Jaali" note="Line on paper">
      <Jaali className="h-full w-full" />
    </Frame>
  ),
  1650: (
    <Frame
      style={{ left: "150px" }}
      no="No. 04"
      title="Vine, a border"
      note="Line on paper"
      className="frame-narrow"
    >
      <VineBand className="h-full w-full" />
    </Frame>
  ),
};

/* The right wall reads far-to-near, so content sits from the segment's far end. */
const rightWall: Record<number, ReactNode> = {
  0: (
    <div className="wall-text">
      <p>Gallery I. Entrance.</p>
      <p>
        Henna is drawn to fade. We hang it anyway. Every work in this house
        begins as a line on paper and ends on a hand.
      </p>
    </div>
  ),
  1100: (
    <Frame style={{ left: "60px" }} no="No. 03" title="Rosette, ten petals" note="Line on paper">
      <Rosette inner={10} outer={10} className="h-full w-full" />
    </Frame>
  ),
};

export function Hero() {
  return (
    <section className="hero-track" aria-labelledby="hero-title" data-tone="dark" data-nav-bare="all">
      <div id="hero-stage" className="hero-stage" data-light="day">
        <HeroEffects stageId="hero-stage" />

        <div className="viewport3d" aria-hidden="true">
          <div className="room" style={{ "--Dn": DEPTH } as Vars}>
            {spans.map(({ z, len }) => (
              <Seg key={`c${z}`} side="ceiling" z={z} len={len} />
            ))}
            {spans.map(({ z, len }) => (
              <Seg key={`f${z}`} side="floor" z={z} len={len} />
            ))}
            {spans.map(({ z, len }) => (
              <Seg key={`l${z}`} side="l" z={z} len={len} />
            ))}
            {spans.map(({ z, len }) => (
              <Seg key={`r${z}`} side="r" z={z} len={len} />
            ))}
            {/* What hangs on the walls: transparent layers just off the
                wall surface, so nothing is clipped at a segment seam. */}
            {spans.map(({ z, len }) =>
              leftWall[z] ? (
                <Seg key={`dl${z}`} side="l" z={z} len={len} decal>
                  {leftWall[z]}
                </Seg>
              ) : null,
            )}
            {spans.map(({ z, len }) =>
              rightWall[z] ? (
                <Seg key={`dr${z}`} side="r" z={z} len={len} decal>
                  {rightWall[z]}
                </Seg>
              ) : null,
            )}

            <div className="wall-back">
              <div className="beam" />
              <Frame
                no="No. 01"
                title="Rosette, drawn from the centre"
                note="Henna-brown line on paper · Opening work"
                className="frame-main"
              >
                <Rosette live from={0.12} to={0.9} className="h-full w-full" />
              </Frame>
            </div>
          </div>
        </div>

        <div className="room-veil grain" aria-hidden="true" />

        <div className="hero-copy">
          <p className="t-placard flex items-center gap-3 text-paper-300">
            <span className="now-dot" aria-hidden="true" />
            Now showing · Gallery I
          </p>
          <h1
            id="hero-title"
            className="t-display mt-4 text-[length:var(--step-title)] text-paper-50"
          >
            Henna, hung
            <br />
            <em className="italic">like art.</em>
          </h1>
          <p className="mt-4 max-w-[30ch] text-[length:var(--step-standfirst)] leading-snug text-paper-100/85">
            A private gallery of hand-drawn mehendi. Bridal, festive,
            editorial.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href={bookHref} className="btn-paper">
              Book your date
            </a>
            <span className="t-placard flex items-center gap-3 text-paper-300">
              <span className="scroll-line" aria-hidden="true" />
              Scroll to walk in
            </span>
          </div>
        </div>

        <a href={bookHref} className="hero-commission t-placard">
          Commission a piece like No. 01
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
