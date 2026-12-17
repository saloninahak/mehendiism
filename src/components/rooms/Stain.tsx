import { Rosette } from "../motifs/Motifs";
import { Lamp } from "./Lamp";
import { RoomLabel } from "./RoomLabel";

/**
 * Gallery II: The Stain. The emotion here is waiting.
 * A pinned room. As the visitor scrolls, forty-eight hours pass on the wall
 * clock and a single rosette moves through the real colours of henna:
 * wet paste, the orange of the first lift, and the maroon it settles into.
 */
const stages = [
  {
    hour: "Hour 0",
    name: "Paste",
    text: "It goes on dark and wet, the colour of river mud. Someone tells you not to touch anything, and for once you listen.",
  },
  {
    hour: "Hour 8",
    name: "Lift",
    text: "The paste falls away in flakes. Underneath is a bright orange, like a struck match. It looks wrong. It isn't.",
  },
  {
    hour: "Hour 48",
    name: "Stain",
    text: "It deepens into maroon, the colour on our walls. It stays on the skin for a while, and in the photographs for good.",
  },
];

export function Stain() {
  return (
    <section
      className="stain-track"
      data-scene="sticky"
      data-tone="dark"
      data-nav-bare="desk"
      aria-labelledby="stain-title"
    >
      <div className="stain-stage grain">
        <Lamp x="28%" spread="44vw" />
        <div className="room-floor" aria-hidden="true" />
        <RoomLabel no="II" name="The Stain" tone="dark" className="stain-label" />

        <div className="stain-art" aria-hidden="true">
          <Rosette className="stain-rosette" />
          <p className="stain-clock t-placard">
            <span className="stain-hours" />
            <span className="opacity-60">hours since the cone</span>
          </p>
        </div>

        <div className="stain-copy">
          <h2 id="stain-title" className="sr-only">
            The stain: paste, lift, and maroon over forty-eight hours
          </h2>
          <ol className="stain-stages">
            {stages.map((s, i) => (
              <li key={s.name} className="stain-step" style={{ "--i": i } as React.CSSProperties}>
                <p className="t-placard stain-hour">
                  {s.hour} <span className="opacity-50">·</span> {s.name}
                </p>
                <p className="t-display stain-text">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="stain-coda t-display">
            The waiting is <em>part of the gift.</em>
          </p>
        </div>
      </div>
    </section>
  );
}
