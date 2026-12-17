# Licenses

Every dependency used by Mehendiism, with its licence. All are OSI-approved
(fonts are under the SIL Open Font License, which is OSI-approved).
No GSAP is used.

## Runtime

| Package | Purpose | Licence |
|---|---|---|
| next | Framework (App Router) | MIT |
| react, react-dom | UI | MIT |
| lenis | Smooth wheel scrolling | MIT |
| motion | UI motion, scroll fallback | MIT |
| @fontsource-variable/fraunces | Display serif | OFL-1.1 (font), MIT (package) |
| @fontsource-variable/manrope | Body sans | OFL-1.1 (font), MIT (package) |
| @fontsource/tiro-devanagari-hindi | Devanagari accent | OFL-1.1 (font), MIT (package) |
| @fontsource-variable/caveat | Visitor's Book handwriting | OFL-1.1 (font), MIT (package) |
| nodemailer | Optional enquiry email (only when `SMTP_URL` is set) | MIT-0 |

Enquiries are stored with Node's built-in `node:sqlite`, so no native
database package is installed.

## Development

| Package | Purpose | Licence |
|---|---|---|
| typescript | Types | Apache-2.0 |
| tailwindcss, @tailwindcss/postcss | Styling | MIT |
| postcss | CSS pipeline | MIT |
| @biomejs/biome | Lint and format | MIT OR Apache-2.0 |
| @types/node, @types/react, @types/react-dom, @types/nodemailer | Type definitions | MIT |
| playwright | Screenshot tour (`scripts/tour.mjs`) | Apache-2.0 |

Planned and added when their rooms are built: ogl (MIT), keystatic (MIT),
@lhci/cli (Apache-2.0), web-vitals (Apache-2.0), Umami (MIT, self-hosted).
