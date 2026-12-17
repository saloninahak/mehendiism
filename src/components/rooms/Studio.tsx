import type { CSSProperties, ReactNode } from "react";
import { Jaali, Keri, Mor, VineBand } from "../motifs/Motifs";
import { RoomLabel } from "./RoomLabel";

/**
 * Gallery V: The Studio. The emotion is devotion: the hours nobody sees.
 * An artist's desk seen from above. Pinned sheets, pencil notes in the
 * margins, the four motifs every student learns first, and the class.
 */

type Sheet = {
  word: string;
  hi: string;
  meaning: string;
  note: string;
  art: ReactNode;
  tilt: number;
};

const glossary: Sheet[] = [
  {
    word: "Keri",
    hi: "कैरी",
    meaning: "The raw mango. Paisley, to the rest of the world.",
    note: "close the curl in one breath",
    art: <Keri className="h-full w-full" />,
    tilt: -2.2,
  },
  {
    word: "Jaali",
    hi: "जाली",
    meaning: "A stone screen. Light let through, eyes kept out.",
    note: "keep every gap the same",
    art: <Jaali className="h-full w-full" />,
    tilt: 1.4,
  },
  {
    word: "Mor",
    hi: "मोर",
    meaning: "The peacock. Asked for at almost every wedding.",
    note: "barbs: lighter at the tips",
    art: <Mor className="h-full w-full" />,
    tilt: -0.8,
  },
  {
    word: "Bel",
    hi: "बेल",
    meaning: "The vine. It goes wherever the hand goes.",
    note: "a leaf on every turn",
    art: <VineBand className="h-full w-full" />,
    tilt: 2.4,
  },
];

const process = [
  {
    n: "01",
    title: "The sketch",
    text: "Every commission starts on paper, sized to your hand, with room left for the things you tell us.",
  },
  {
    n: "02",
    title: "The cone",
    text: "Paste mixed fresh and rolled into cones by hand. [TO CONFIRM: natural henna, and what goes into it.]",
  },
  {
    n: "03",
    title: "The stain",
    text: "You go home with aftercare written down, so the colour has every chance to reach maroon.",
  },
];

export function Studio() {
  return (
    <section id="studio" className="studio-room" data-tone="light" aria-labelledby="studio-title">
      <div className="studio-desk grain">
        <span className="studio-pencil" aria-hidden="true" />
        <header className="studio-head" data-reveal>
          <RoomLabel no="V" name="The Studio" />
          <h2 id="studio-title" className="t-display studio-title">
            The hours
            <br />
            <em>nobody sees.</em>
          </h2>
          <p className="studio-standfirst">
            Before a line goes on a hand, it is drawn a hundred times on paper.
            This is the desk where that happens.
          </p>
        </header>

        <div className="studio-sheets">
          {glossary.map((g) => (
            <figure
              key={g.word}
              className="sheet"
              style={{ "--tilt": `${g.tilt}deg` } as CSSProperties}
              data-reveal
            >
              <span className="sheet-tape" aria-hidden="true" />
              <div className="sheet-art">{g.art}</div>
              <figcaption>
                <p className="sheet-word t-display">
                  {g.word}{" "}
                  <span lang="hi" className="font-deva sheet-hi">
                    {g.hi}
                  </span>
                </p>
                <p className="sheet-meaning">{g.meaning}</p>
                <p className="sheet-note">{g.note}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="studio-process" data-reveal>
          <p className="t-placard text-maroon-700">How a piece is made</p>
          <ol>
            {process.map((p) => (
              <li key={p.n}>
                <span className="process-n t-display">{p.n}</span>
                <div>
                  <p className="process-title">{p.title}</p>
                  <p className="process-text">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <article id="learn" className="learn-card" data-reveal aria-labelledby="learn-title">
          <span className="sheet-tape" aria-hidden="true" />
          <p className="t-placard text-maroon-700">Learn</p>
          <h3 id="learn-title" className="t-display learn-title">
            For anyone who has watched,
            <br />
            <em>and wanted the cone in their own hand.</em>
          </h3>
          <p className="learn-text">
            Classes in the same four motifs on this desk. You leave with your
            first clean line, and the patience to make the next one.
          </p>
          <dl className="learn-facts">
            <div>
              <dt>Format</dt>
              <dd>[TO CONFIRM]</dd>
            </div>
            <div>
              <dt>Length</dt>
              <dd>[TO CONFIRM]</dd>
            </div>
            <div>
              <dt>Batch</dt>
              <dd>[TO CONFIRM]</dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>[TO CONFIRM]</dd>
            </div>
          </dl>
          <a href="/?type=class#enquire" className="btn-maroon" data-magnetic data-cursor="Ask">
            Ask about the next class
          </a>
        </article>
      </div>
    </section>
  );
}
