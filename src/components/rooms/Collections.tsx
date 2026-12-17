import { Mor, Rosette, VineBand } from "../motifs/Motifs";
import { Lamp } from "./Lamp";
import { RoomLabel } from "./RoomLabel";

/**
 * Gallery VI: Four Rooms. Same palette, four different feelings.
 * Bridal gets the whole room: maroon walls, gold hairlines, the richest
 * light. The other three are doorways off it, each lit for its own hour.
 */

const rooms = [
  {
    key: "festive",
    name: "Festive",
    feeling: "Sisters on one charpai, one cone between them.",
    text: "Karva Chauth, Teej, Eid, Diwali. Lighter work for days that end with lamps and too much food.",
    mood: "room-festive",
    art: <Rosette inner={8} outer={10} className="h-full w-full" />,
  },
  {
    key: "editorial",
    name: "Editorial",
    feeling: "Being looked at, on purpose.",
    text: "Shoots, campaigns, film. Henna drawn to hold up under a macro lens and from across a set.",
    mood: "room-editorial",
    art: <Mor className="h-full w-full" />,
  },
  {
    key: "everyday",
    name: "Everyday",
    feeling: "A small secret on a Tuesday.",
    text: "One fine line along a finger, for no occasion at all. The kind you catch yourself looking at on the train.",
    mood: "room-everyday",
    art: <VineBand className="h-full w-full" />,
  },
];

export function Collections() {
  return (
    <section id="collections" aria-labelledby="bridal-title">
      {/* The Bridal Room */}
      <div className="bridal-room grain" data-tone="dark">
        <div className="bridal-arch" aria-hidden="true" />
        <Lamp x="calc(100% - 6vw - min(22vw, 310px))" spread="36vw" className="lamp-warm" />
        <div className="room-floor" aria-hidden="true" />
        <div className="bridal-inner">
          <div className="bridal-copy" data-reveal>
            <RoomLabel no="VI" name="The Bridal Room" tone="dark" />
            <h2 id="bridal-title" className="t-display bridal-title">
              The hands you will
              <br />
              look down at <em>all day.</em>
            </h2>
            <p className="bridal-lede">
              During the vows. Reaching for his hand. In every photograph your
              grandchildren will ever see of this day.
            </p>
            <p className="bridal-text">
              Elbow to fingertip, and feet if you want them. A name hidden
              somewhere for him to find. A few hours of sitting still, which
              turns out to be the quietest part of the wedding.
            </p>
            <dl className="bridal-facts">
              <div>
                <dt>Sitting time</dt>
                <dd>[TO CONFIRM]</dd>
              </div>
              <div>
                <dt>Brides per season</dt>
                <dd>Limited. [TO CONFIRM: number]</dd>
              </div>
              <div>
                <dt>Design consult</dt>
                <dd>[TO CONFIRM]</dd>
              </div>
            </dl>
            <a href="/?type=bridal#enquire" className="btn-paper" data-magnetic data-cursor="Book">
              Reserve your bridal date
            </a>
          </div>
          <figure className="bridal-work" data-reveal>
            <div className="bridal-pool" aria-hidden="true" />
            <div className="frame bridal-frame">
              <div className="mat bridal-mat">
                <Rosette className="bridal-rosette" />
              </div>
            </div>
            <figcaption className="bridal-placard">
              <span className="placard-title">Rosette, for a bride</span>
              <span className="placard-note">Line study. Client photographs hang here once permitted. [TO CONFIRM]</span>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Three doorways */}
      <div className="doorways" data-tone="dark">
        <p className="doorways-kicker t-placard" data-reveal>
          Three more rooms, three other feelings
        </p>
        <div className="doorways-row">
          {rooms.map((r) => (
            <article key={r.key} className={`doorway ${r.mood}`} data-reveal aria-labelledby={`room-${r.key}`}>
              <div className="doorway-arch">
                <div className="doorway-light" aria-hidden="true" />
                <div className="doorway-floor" aria-hidden="true" />
                <div className="frame doorway-frame">
                  <div className="mat doorway-mat">{r.art}</div>
                </div>
              </div>
              <h3 id={`room-${r.key}`} className="t-placard doorway-name">
                {r.name}
              </h3>
              <p className="t-display doorway-feeling">{r.feeling}</p>
              <p className="doorway-text">{r.text}</p>
              <a href={`/?type=${r.key}#enquire`} className="doorway-link t-placard" data-cursor="Book">
                Enquire <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
