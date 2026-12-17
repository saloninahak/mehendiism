/**
 * The catalogue. People do not come for a motif; they come for a moment.
 * Every exhibit is named for a feeling first (`feeling`, `moment`) and only
 * then described as a design. The moments are real henna rituals, not
 * invented client stories. Client and occasion lines stay [TO CONFIRM]
 * until there is permission to name them.
 *
 * The artwork is a code-drawn line study (`art`) until photographs arrive:
 * add `image: "/works/<file>.avif"` and the Exhibit shows the photograph.
 */
export type Art = "rosette" | "rosette10" | "jaali" | "vine" | "keri" | "mor";

export type Work = {
  slug: string;
  no: string;
  feeling: string;
  moment: string;
  title: string;
  motif: string;
  motifHi: string;
  medium: string;
  art: Art;
  image?: string;
  story: string[];
  meaning: string;
  occasion: string;
};

export const works: Work[] = [
  {
    slug: "the-night-before",
    no: "01",
    feeling: "The night before",
    moment:
      "The house is finally asleep. Your palms are held open under one lamp, and a flower is being drawn in the middle of them, one ring at a time.",
    title: "Rosette, drawn from the centre",
    motif: "Rosette",
    motifHi: "फूल",
    medium: "Henna-brown line on paper. Study",
    art: "rosette",
    story: [
      "Most bridal hands begin at the same point: the centre of the palm. A dot, a ring of petals, a ring of dots, and outwards until the palm runs out.",
      "It is slow on purpose. For a few hours nobody can ask anything of you. You only have to sit still and be drawn.",
    ],
    meaning:
      "The rosette reads as wholeness. Everything drawn after it on the hand is measured from it.",
    occasion: "[TO CONFIRM]",
  },
  {
    slug: "the-name-in-the-leaves",
    no: "02",
    feeling: "The name in the leaves",
    moment:
      "Somewhere along the wrist, two letters are hidden between the leaves. Tonight he will have to find them, and everyone will be watching him try.",
    title: "Vine, a border",
    motif: "Vine",
    motifHi: "बेल",
    medium: "Henna-brown line on paper. Study",
    art: "vine",
    story: [
      "Bel, the climbing vine, is how henna travels: up a finger, around a wrist, along the arm.",
      "It is also where a name hides best. A leaf turned the wrong way, a curl that is really a letter.",
    ],
    meaning:
      "A vine has no natural end. It is drawn at weddings for exactly that reason.",
    occasion: "[TO CONFIRM]",
  },
  {
    slug: "fed-by-hand",
    no: "03",
    feeling: "Fed by someone else's hand",
    moment:
      "Wet henna cannot hold a spoon. So your mother feeds you, bite by bite, the way she did when you were small.",
    title: "Keri",
    motif: "Paisley",
    motifHi: "कैरी",
    medium: "Henna-brown line on paper. Study",
    art: "keri",
    story: [
      "The world calls it paisley. In henna it is keri, the raw mango, curled at its tip.",
      "Drawn in nested outlines with a small flower held inside it, the way it sits on the side of a palm.",
    ],
    meaning:
      "Keri stands for fruitfulness and the start of summer. It is one of the first shapes a student learns to close cleanly.",
    occasion: "[TO CONFIRM]",
  },
  {
    slug: "seen-through-the-screen",
    no: "04",
    feeling: "Seen, but only by your people",
    moment:
      "A jaali lets the light through and keeps the crowd at a distance. Only the people standing close can see what is behind it.",
    title: "Jaali",
    motif: "Lattice",
    motifHi: "जाली",
    medium: "Henna-brown line on paper. Study",
    art: "jaali",
    story: [
      "Jaali is the pierced stone screen of Mughal and Rajput buildings, cut to let in air and light.",
      "On the back of a hand it becomes a mesh of small petals inside an arch. Skin shows through, so the hand is part of the work.",
    ],
    meaning: "Light through stone. Privacy that is still generous.",
    occasion: "[TO CONFIRM]",
  },
  {
    slug: "two-hands-compared",
    no: "05",
    feeling: "Your sister's hand next to yours",
    moment:
      "Two hands laid side by side on the same cushion. The same flower, counted differently. Someone always compares, and someone always wins.",
    title: "Rosette, ten petals",
    motif: "Rosette",
    motifHi: "फूल",
    medium: "Henna-brown line on paper. Study",
    art: "rosette10",
    story: [
      "Change the number of petals and the whole rosette changes temper. Eight is calm. Ten begins to turn.",
      "Hung beside No. 01 so the two can be compared, the way painters hang studies side by side.",
    ],
    meaning:
      "Repetition is the grammar of henna. The skill is in how evenly a ring closes on itself.",
    occasion: "[TO CONFIRM]",
  },
  {
    slug: "the-colour-you-wake-to",
    no: "06",
    feeling: "The colour you wake up to",
    moment:
      "Morning. You scrape away the dry paste and hold your breath. They say the deeper the stain, the deeper the love.",
    title: "Mor",
    motif: "Peacock feather",
    motifHi: "मोर",
    medium: "Henna-brown line on paper. Study",
    art: "mor",
    story: [
      "The peacock is the figure brides ask for most. Its feather is the longest test of patience: every barb is its own stroke.",
      "This study is only the feather. An eye, a quill, and the barbs that make it move.",
    ],
    meaning:
      "Beauty, longing, and the monsoon. In folk songs the peacock dances when rain is near.",
    occasion: "[TO CONFIRM]",
  },
];

export const workBySlug = (slug: string) => works.find((w) => w.slug === slug);
