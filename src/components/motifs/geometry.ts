/**
 * Motif geometry. Henna is built from repetition: a petal turned around a
 * centre, a dot every few degrees, a scallop edge. Generating that symmetry
 * in code keeps every line exact. These are stand-in studies until the
 * founder's own designs are traced in.
 */

type Token = string | number;
export type Layer = {
  d: string;
  kind: "line" | "dots";
  /** draw start, 0..1 of the scene */
  s: number;
  /** draw length, 0..1 of the scene */
  len: number;
  w?: number;
};

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Rotate by `a` radians then translate, applied to every x,y pair. */
function place(t: Token[], a: number, dx = 0, dy = 0): string {
  const out: string[] = [];
  const c = Math.cos(a);
  const s = Math.sin(a);
  for (let i = 0; i < t.length; i++) {
    const v = t[i];
    if (typeof v === "string") {
      out.push(v);
      continue;
    }
    const x = v;
    const y = t[++i] as number;
    out.push(`${r2(x * c - y * s + dx)},${r2(x * s + y * c + dy)}`);
  }
  return out.join(" ");
}

function ring(t: Token[], count: number, offset = 0): string {
  let d = "";
  for (let i = 0; i < count; i++) d += place(t, offset + (i * 2 * Math.PI) / count);
  return d;
}

function circle(r: number): string {
  return `M${r},0 A${r},${r} 0 1 1 ${-r},0 A${r},${r} 0 1 1 ${r},0 `;
}

function dotRing(r: number, count: number, size: number, offset = 0): string {
  let d = "";
  for (let i = 0; i < count; i++) {
    const a = offset + (i * 2 * Math.PI) / count;
    const x = r2(r * Math.sin(a));
    const y = r2(-r * Math.cos(a));
    d += `M${r2(x + size)},${y} A${size},${size} 0 1 1 ${r2(x - size)},${y} A${size},${size} 0 1 1 ${r2(x + size)},${y} `;
  }
  return d;
}

function scallops(base: number, ctrl: number, count: number): string {
  const pt = (r: number, a: number) => `${r2(r * Math.sin(a))},${r2(-r * Math.cos(a))}`;
  const step = (2 * Math.PI) / count;
  let d = `M${pt(base, 0)} `;
  for (let i = 0; i < count; i++) {
    d += `Q${pt(ctrl, i * step + step / 2)} ${pt(base, (i + 1) * step)} `;
  }
  return d;
}

const petal = (a: number, b: number, w: number): Token[] => [
  "M", 0, -a,
  "C", w, -(a + (b - a) * 0.2), w * 0.9, -(a + (b - a) * 0.66), 0, -b,
  "C", -w * 0.9, -(a + (b - a) * 0.66), -w, -(a + (b - a) * 0.2), 0, -a,
];

/** Rosette in a -200..200 box. */
export function rosette({ inner = 8, outer = 12 } = {}): Layer[] {
  const off = Math.PI / outer;
  return [
    { d: circle(10) + circle(16), kind: "line", s: 0, len: 0.08 },
    {
      d: ring([...petal(18, 46, 12), "M", 0, -23, "L", 0, -39], inner),
      kind: "line",
      s: 0.06,
      len: 0.14,
    },
    { d: circle(52), kind: "line", s: 0.18, len: 0.06 },
    { d: dotRing(60, 24, 1.8), kind: "dots", s: 0.22, len: 0.06 },
    { d: scallops(66, 94, 16), kind: "line", s: 0.24, len: 0.12 },
    { d: circle(86), kind: "line", s: 0.34, len: 0.05, w: 0.6 },
    {
      d: ring([...petal(90, 152, 30), ...petal(98, 140, 18)], outer),
      kind: "line",
      s: 0.36,
      len: 0.2,
    },
    {
      d: ring(
        [
          "M", -8, -112, "Q", 0, -118, 8, -112,
          "M", -10, -122, "Q", 0, -129, 10, -122,
          "M", -7, -132, "Q", 0, -138, 7, -132,
        ],
        outer,
      ),
      kind: "line",
      s: 0.5,
      len: 0.12,
      w: 0.7,
    },
    { d: ring(petal(124, 150, 6), outer, off), kind: "line", s: 0.56, len: 0.1 },
    { d: circle(160), kind: "line", s: 0.64, len: 0.06 },
    { d: dotRing(168, 48, 1.5), kind: "dots", s: 0.7, len: 0.06 },
    { d: scallops(174, 202, 36), kind: "line", s: 0.72, len: 0.16 },
    { d: dotRing(194, 36, 2, Math.PI / 36), kind: "dots", s: 0.86, len: 0.08 },
  ];
}

/** Jaali: overlapping circles inside a jharokha arch. Box 0..300 x 0..400. */
export function jaali() {
  const arch =
    "M24,396 L24,168 C24,96 96,62 150,14 C204,62 276,96 276,168 L276,396 Z";
  const archInner =
    "M38,396 L38,172 C38,108 104,76 150,32 C196,76 262,108 262,172 L262,396";
  let lattice = "";
  const r = 26;
  for (let y = 0; y <= 420; y += r) {
    for (let x = (y / r) % 2 ? r / 2 : 0; x <= 320; x += r) {
      lattice += `M${x + r},${y} A${r},${r} 0 1 1 ${x - r},${y} A${r},${r} 0 1 1 ${x + r},${y} `;
    }
  }
  return { arch, archInner, lattice };
}

/** Vine band: one stem, alternating leaves, a dot at each turn. Box 0..100 x 0..400. */
export function vineBand() {
  const A = 18;
  let stem = "M50,0 ";
  let leaves = "";
  let dots = "";
  const leaf: Token[] = ["M", 0, 0, "C", 6, -6, 8, -16, 0, -24, "C", -8, -16, -6, -6, 0, 0];
  for (let i = 0, y = 0; y < 400; i++, y += 40) {
    const sgn = i % 2 ? -1 : 1;
    stem += `C${50 + sgn * A * 1.3},${y + 10} ${50 + sgn * A * 1.3},${y + 30} 50,${y + 40} `;
    leaves += place(leaf, (sgn * Math.PI) / 2.6, 50 + sgn * A, y + 20);
    const dx = 50 - sgn * 14;
    dots += `M${dx + 1.6},${y + 20} A1.6,1.6 0 1 1 ${dx - 1.6},${y + 20} A1.6,1.6 0 1 1 ${dx + 1.6},${y + 20} `;
  }
  return { stem, leaves, dots, rails: "M8,0 L8,400 M92,0 L92,400 M14,0 L14,400 M86,0 L86,400" };
}

/** Keri (paisley): nested teardrops curled at the tip, a flower inside. Box -100..100. */
export function keri() {
  const outer =
    "M8,88 C-52,92 -86,46 -74,-4 C-64,-46 -26,-64 6,-74 C30,-82 46,-96 40,-110 C66,-96 74,-62 66,-30 C80,8 72,82 8,88 Z";
  // Inner contours: the same drop, scaled toward its belly.
  const shrink = (k: number) =>
    outer.replace(/-?\d+(\.\d+)?,-?\d+(\.\d+)?/g, (pair) => {
      const [x, y] = pair.split(",").map(Number);
      return `${r2((x + 2) * k - 2)},${r2((y - 18) * k + 18)}`;
    });
  let scallop = "";
  // Scallops along the outer edge: small arcs every few units of the curve
  // are approximated by a dotted second outline.
  const dots: string[] = [];
  const pts = [
    [8, 98], [-30, 95], [-62, 78], [-84, 46], [-90, 10], [-84, -24], [-66, -50],
    [-40, -68], [-12, -80], [14, -88], [34, -100], [50, -112], [70, -96],
    [80, -66], [80, -34], [88, 0], [88, 34], [78, 66], [52, 90],
  ];
  for (const [x, y] of pts) {
    dots.push(`M${x + 2},${y} A2,2 0 1 1 ${x - 2},${y} A2,2 0 1 1 ${x + 2},${y}`);
  }
  scallop = dots.join(" ");
  // A small rosette in the belly.
  let flower = "";
  for (let i = 0; i < 8; i++) {
    flower += place(["M", 0, -6, "C", 6, -10, 5, -18, 0, -24, "C", -5, -18, -6, -10, 0, -6], (i * Math.PI) / 4, -6, 26);
  }
  flower += `M2,26 A8,8 0 1 1 -14,26 A8,8 0 1 1 2,26`;
  return { outer, inner1: shrink(0.8), inner2: shrink(0.62), dots: scallop, flower };
}

/** Mor (peacock feather): quill, eye, and barbs. Box -100..100 x -120..120. */
export function mor() {
  const quill = "M0,118 C2,60 -2,0 0,-58";
  const eye = [
    "M0,-112 C30,-108 38,-70 30,-50 C22,-30 -22,-30 -30,-50 C-38,-70 -30,-108 0,-112 Z",
    "M0,-98 C20,-95 26,-70 20,-56 C14,-44 -14,-44 -20,-56 C-26,-70 -20,-95 0,-98 Z",
  ];
  const pupil = "M0,-84 C10,-82 12,-68 8,-62 C4,-56 -4,-56 -8,-62 C-12,-68 -10,-82 0,-84 Z";
  let barbs = "";
  for (let y = -46; y <= 104; y += 7) {
    const t = (y + 46) / 150; // 0 at the eye, 1 at the base
    const len = 70 - t * 52;
    const lift = 26 - t * 14;
    barbs += `M0,${y} Q${r2(len * 0.55)},${r2(y - lift * 0.4)} ${r2(len)},${r2(y - lift)} `;
    barbs += `M0,${y} Q${r2(-len * 0.55)},${r2(y - lift * 0.4)} ${r2(-len)},${r2(y - lift)} `;
  }
  // Barbs around the eye.
  for (let i = 0; i < 18; i++) {
    const a = -Math.PI / 2 + ((i - 8.5) / 9) * 1.45 * Math.PI * 0.62;
    const r1 = 44;
    const r2_ = 60 + (i % 2) * 8;
    const cx = 0;
    const cy = -72;
    barbs += `M${r2(cx + Math.cos(a) * r1 * 0.78)},${r2(cy + Math.sin(a) * r1)} L${r2(cx + Math.cos(a) * r2_ * 0.8)},${r2(cy + Math.sin(a) * r2_)} `;
  }
  return { quill, eye, pupil, barbs };
}
