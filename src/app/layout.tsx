import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/manrope";
import "@fontsource-variable/caveat";
import "@fontsource/tiro-devanagari-hindi/400.css";
import type { Metadata, Viewport } from "next";
import { Cursor } from "@/components/Cursor";
import { Door } from "@/components/Door";
import { FloatingCta } from "@/components/FloatingCta";
import { Nav } from "@/components/Nav";
import { SceneDriver } from "@/components/SceneDriver";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/content/site";
import { SESSION_KEY } from "@/design/tokens";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Mehendiism · Bridal mehendi artist and henna studio",
    template: "%s · Mehendiism",
  },
  description:
    "Mehendiism is a henna art studio. Bridal, festive and editorial mehendi drawn by hand, and classes for anyone who wants to learn the art.",
  openGraph: {
    title: "Mehendiism: The Exhibition",
    description: "Henna, hung like art. Bridal, festive and editorial mehendi, and classes.",
    type: "website",
    siteName: "Mehendiism",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#1a100d",
  width: "device-width",
  initialScale: 1,
};

/** Runs before paint: returning visitors in this session never see the door. */
const doorGate = `document.documentElement.classList.add("js");try{if(sessionStorage.getItem(${JSON.stringify(SESSION_KEY)})||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.door="seen"}catch(e){document.documentElement.dataset.door="seen"}`;

/** Structured data. Only facts we know; the rest is added once confirmed. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#business`,
  name: "Mehendiism",
  description: "Henna art studio: bridal, festive and editorial mehendi, and henna classes.",
  url: site.url,
  sameAs: [`https://instagram.com/${site.instagram}`],
  knowsAbout: ["Bridal mehendi", "Henna art", "Mehendi classes"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: doorGate }} />
        <noscript>
          <style>{".door{display:none!important}"}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Door />
        <SmoothScroll />
        <SceneDriver />
        <Cursor />
        <Nav />
        <main id="main">{children}</main>
        <FloatingCta />
      </body>
    </html>
  );
}
