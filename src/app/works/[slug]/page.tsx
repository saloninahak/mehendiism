import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArtFor } from "@/components/motifs/Motifs";
import { workBySlug, works } from "@/content/works";

/**
 * A viewing room: one work, one bench, the whole story.
 * The frame arrives from the Gallery Walk as a shared element
 * (view-transition-name matches the thumbnail).
 */
export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const w = workBySlug(slug);
  if (!w) return {};
  return {
    title: `No. ${w.no}, ${w.feeling}`,
    description: w.moment,
    openGraph: { title: `No. ${w.no}: ${w.feeling} · Mehendiism`, description: w.moment },
  };
}

export default async function ViewingRoom({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = workBySlug(slug);
  if (!w) notFound();
  const i = works.indexOf(w);
  const next = works[(i + 1) % works.length];

  return (
    <article className="vr grain">
      <a href="/#gallery" className="vr-back t-placard">
        <span aria-hidden="true">←</span> Back to the Walk
      </a>

      <div className="vr-wall" data-tone="dark" data-tone-sm="light">
        <div className="vr-lamp" aria-hidden="true" />
        <div className="frame vr-frame">
          <div className="mat vr-mat" style={{ viewTransitionName: `work-${w.slug}` } as CSSProperties}>
            <ArtFor art={w.art} />
          </div>
        </div>
      </div>

      <div className="vr-text" data-tone="dark">
        <p className="vr-no t-display">No. {w.no}</p>
        <h1 className="t-display vr-feeling">{w.feeling}</h1>
        <p className="vr-moment">{w.moment}</p>

        <dl className="vr-facts">
          <div>
            <dt>Work</dt>
            <dd>{w.title}</dd>
          </div>
          <div>
            <dt>Motif</dt>
            <dd>
              {w.motif}{" "}
              <span lang="hi" className="font-deva">
                {w.motifHi}
              </span>
            </dd>
          </div>
          <div>
            <dt>Medium</dt>
            <dd>{w.medium}</dd>
          </div>
          <div>
            <dt>Occasion</dt>
            <dd>{w.occasion}</dd>
          </div>
        </dl>

        <section className="vr-section">
          <h2 className="t-placard">The story</h2>
          {w.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
        <section className="vr-section">
          <h2 className="t-placard">What the motif carries</h2>
          <p>{w.meaning}</p>
        </section>
        <section className="vr-section">
          <h2 className="t-placard">Process</h2>
          <p className="vr-pending">Process photographs of this piece will hang here. [TO CONFIRM]</p>
        </section>

        <div className="vr-cta">
          <p className="t-display">
            Want a moment
            <br />
            <em>like this one?</em>
          </p>
          <a href={`/?work=${encodeURIComponent(w.title)}#enquire`} className="btn-paper" data-magnetic data-cursor="Book">
            Commission something like this
          </a>
        </div>

        <a href={`/works/${next.slug}`} className="vr-next">
          <span className="t-placard">Next room</span>
          <span className="t-display">
            No. {next.no}, {next.feeling} <span aria-hidden="true">→</span>
          </span>
        </a>
      </div>
    </article>
  );
}
