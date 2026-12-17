import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Colophon",
  description: "Who made Mehendiism: The Exhibition, and with what.",
};

const credits: [string, string[]][] = [
  ["Artist and founder", ["[Founder's name, TO CONFIRM]"]],
  ["Artwork", ["All henna work by Mehendiism. Line studies drawn in code from the founder's motifs, until her photographs are hung."]],
  [
    "Type",
    [
      "Fraunces, by Undercase Type (SIL Open Font License)",
      "Manrope, by Mikhail Sharanda (SIL Open Font License)",
      "Tiro Devanagari Hindi, by Tiro Typeworks (SIL Open Font License)",
      "Caveat, by Impallari Type (SIL Open Font License)",
    ],
  ],
  [
    "Built with",
    [
      "Next.js and React (MIT)",
      "Tailwind CSS (MIT)",
      "Lenis smooth scroll (MIT)",
      "Motion (MIT)",
      "Nodemailer (MIT-0)",
      "Fontsource (MIT)",
    ],
  ],
  ["Light", ["The house lighting follows your local time: morning, day, or evening lamps."]],
];

export default function Colophon() {
  return (
    <section className="colophon grain" data-tone="dark">
      <p className="t-placard">Colophon · The credits wall</p>
      <h1 className="t-display">
        Mehendiism:
        <br />
        <em>The Exhibition</em>
      </h1>
      <p className="colophon-thesis">Henna is a slow art. This house was built to be walked slowly.</p>
      <dl>
        {credits.map(([k, v]) => (
          <div key={k}>
            <dt className="t-placard">{k}</dt>
            {v.map((x) => (
              <dd key={x}>{x}</dd>
            ))}
          </div>
        ))}
      </dl>
      <a href="/" className="t-placard colophon-back">
        <span aria-hidden="true">←</span> Back to the entrance
      </a>
    </section>
  );
}
