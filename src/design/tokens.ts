/**
 * Mehendiism design tokens. Single source of truth.
 * Mirrored as CSS variables in src/app/globals.css (keep in sync).
 *
 * Motion language: three curves, three durations. Nothing else moves this site.
 */

export const color = {
  // Maroon is provisional until sampled from the logo. [TO CONFIRM]
  maroon900: "#3A0F14",
  maroon700: "#5C1A22",
  maroon500: "#7E2A33",
  maroon200: "#C9A3A0",
  pasteGreen: "#3F3A22",
  pasteOrange: "#B5601F",
  paper50: "#F6EFE3",
  paper100: "#EDE3D2",
  paper300: "#D8C9AE",
  ink: "#241A17",
  goldHairline: "#A88B4A",
} as const;

export const ease = {
  /** A drawn line: quick start, soft landing. */
  brush: [0.22, 0.61, 0.36, 1],
  /** Slow diffusion into paper. */
  ink: [0.45, 0, 0.15, 1],
  /** A curtain or door moving. */
  unveil: [0.76, 0, 0.24, 1],
} as const;

/** Seconds (Motion uses seconds). */
export const duration = {
  stroke: 0.45,
  bloom: 0.9,
  stain: 1.6,
} as const;

/** Editorial type scale names; sizes live in CSS as --step-*. */
export const typeScale = [
  "monument",
  "title",
  "headline",
  "standfirst",
  "placard",
  "body",
  "marginalia",
  "numeral",
] as const;

export const SESSION_KEY = "mehendiism:door-seen";
