import type { CSSProperties } from "react";

/**
 * A ceiling track light: the can, a soft volumetric beam (no hard edges,
 * real beams never have them), and the pool it leaves on the wall.
 * x: horizontal position of the can; spread: width of the beam where it lands.
 */
export function Lamp({
  x = "50%",
  spread = "40vw",
  className = "",
}: {
  x?: string;
  spread?: string;
  className?: string;
}) {
  return (
    <div className={`lamp ${className}`} style={{ "--lamp-x": x, "--lamp-s": spread } as CSSProperties} aria-hidden="true">
      <span className="lamp-track" />
      <span className="lamp-can" />
      <span className="lamp-beam" />
      <span className="lamp-wash" />
    </div>
  );
}
