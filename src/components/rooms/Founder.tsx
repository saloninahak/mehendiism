import { Lamp } from "./Lamp";
import { RoomLabel } from "./RoomLabel";

/**
 * Gallery VII: The Artist's Room. The emotion is trust: you are letting a
 * stranger hold your hands for hours. One lamp, one portrait, her words.
 *
 * The quote below is a DRAFT written from the founder's stated vision
 * ("make art outlive trends, spread the word for art"). Replace it with her
 * own words. Name and portrait are [TO CONFIRM].
 */
export function Founder() {
  return (
    <section id="artist" className="founder-room grain" data-tone="dark" aria-labelledby="founder-title">
      <Lamp x="26%" spread="38vw" />
      <div className="room-floor" aria-hidden="true" />
      <div className="founder-inner">
        <figure className="founder-portrait" data-reveal>
          {/* An empty frame waiting for the photograph, with the
              installer's card tucked into the corner. [TO CONFIRM] */}
          <div className="frame founder-frame">
            <div className="mat founder-mat" />
            <p className="founder-card">
              Portrait of the artist.
              <br />
              To be hung.
            </p>
          </div>
          <figcaption className="founder-caption">
            <span className="placard-title">The artist, at her desk</span>
            <span className="placard-note">Photograph to be confirmed</span>
          </figcaption>
        </figure>

        <div className="founder-words" data-reveal>
          <RoomLabel no="VII" name="The Artist's Room" tone="dark" />
          <h2 id="founder-title" className="sr-only">
            The founder of Mehendiism, in her own words
          </h2>
          <blockquote className="t-display founder-quote">
            <p>
              Trends change every season. A line drawn well does not.
            </p>
            <p>
              I want henna to be looked at the way we look at a painting:{" "}
              <em>slowly, and more than once.</em>
            </p>
          </blockquote>
          <p className="founder-sign">
            <span className="founder-name">[Founder&apos;s name, TO CONFIRM]</span>
            <span className="t-placard">Founder and artist, Mehendiism</span>
          </p>
          <p className="founder-draft">
            Draft wording. To be replaced with her own words.
          </p>
        </div>
      </div>
    </section>
  );
}
