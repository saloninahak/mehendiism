import { type CSSProperties, useId } from "react";
import { jaali, keri, mor, rosette, vineBand } from "./geometry";

type DrawStyle = CSSProperties & Record<`--${string}`, string | number>;

/**
 * Rosette study. When `live`, each layer draws in from scroll progress (--p
 * on an ancestor) between `from` and `to`; otherwise it hangs finished.
 */
export function Rosette({
  inner,
  outer,
  live = false,
  from = 0,
  to = 1,
  className = "",
  title,
}: {
  inner?: number;
  outer?: number;
  live?: boolean;
  from?: number;
  to?: number;
  className?: string;
  title?: string;
}) {
  const span = to - from;
  return (
    <svg
      viewBox="-205 -205 410 410"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {rosette({ inner, outer }).map((l, i) => {
        const style: DrawStyle | undefined = live
          ? { "--s": from + l.s * span, "--len": l.len * span }
          : undefined;
        return l.kind === "dots" ? (
          <path
            key={i}
            d={l.d}
            className={live ? "ink-dots" : "ink-fill"}
            style={style}
          />
        ) : (
          <path
            key={i}
            d={l.d}
            pathLength={1}
            strokeWidth={(l.w ?? 1) * 1.6}
            className={live ? "ink-line" : "ink-still"}
            style={style}
          />
        );
      })}
    </svg>
  );
}

export function Jaali({ className = "" }: { className?: string }) {
  const j = jaali();
  const id = `jaali-${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 300 410" className={className} aria-hidden="true" fill="none">
      <defs>
        <clipPath id={id}>
          <path d={j.archInner} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <path d={j.lattice} className="ink-still" strokeWidth="1" />
      </g>
      <path d={j.arch} className="ink-still" strokeWidth="2" />
      <path d={j.archInner} className="ink-still" strokeWidth="1" />
    </svg>
  );
}

export function VineBand({ className = "" }: { className?: string }) {
  const v = vineBand();
  return (
    <svg
      viewBox="0 0 100 400"
      className={className}
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
    >
      <path d={v.rails} className="ink-still" strokeWidth="0.8" />
      <path d={v.stem} className="ink-still" strokeWidth="1.4" />
      <path d={v.leaves} className="ink-still" strokeWidth="1.1" />
      <path d={v.dots} className="ink-fill" />
    </svg>
  );
}

export function Keri({ className = "" }: { className?: string }) {
  const k = keri();
  return (
    <svg viewBox="-105 -125 210 235" className={className} aria-hidden="true" fill="none" strokeLinejoin="round">
      <path d={k.outer} className="ink-still" strokeWidth="2" />
      <path d={k.inner1} className="ink-still" strokeWidth="1.1" />
      <path d={k.inner2} className="ink-still" strokeWidth="1.1" />
      <path d={k.flower} className="ink-still" strokeWidth="1" />
      <path d={k.dots} className="ink-fill" />
    </svg>
  );
}

export function Mor({ className = "" }: { className?: string }) {
  const m = mor();
  return (
    <svg viewBox="-90 -125 180 250" className={className} aria-hidden="true" fill="none" strokeLinecap="round">
      <path d={m.barbs} className="ink-still" strokeWidth="0.8" />
      <path d={m.quill} className="ink-still" strokeWidth="1.8" />
      {m.eye.map((d) => (
        <path key={d} d={d} className="ink-still" strokeWidth="1.3" />
      ))}
      <path d={m.pupil} className="ink-fill" />
    </svg>
  );
}

/** Renders the study for a catalogue entry. */
export function ArtFor({ art, className = "h-full w-full" }: { art: import("@/content/works").Art; className?: string }) {
  switch (art) {
    case "rosette":
      return <Rosette className={className} />;
    case "rosette10":
      return <Rosette inner={10} outer={10} className={className} />;
    case "jaali":
      return <Jaali className={className} />;
    case "vine":
      return <VineBand className={className} />;
    case "keri":
      return <Keri className={className} />;
    case "mor":
      return <Mor className={className} />;
  }
}
