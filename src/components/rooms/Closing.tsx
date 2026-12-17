import { site } from "@/content/site";
import { Rosette } from "../motifs/Motifs";
import { Lamp } from "./Lamp";

/**
 * The last room. Maroon, the colour of the finished stain. One line, one
 * invitation. The rosette draws itself in gold as you arrive.
 */
export function Closing() {
  return (
    <section className="closing grain" data-scene="view" data-tone="dark" aria-labelledby="closing-title">
      <Lamp x="50%" spread="60vw" className="lamp-warm" />
      <Rosette live className="closing-rosette" />
      <div className="closing-inner">
        <h2 id="closing-title" className="t-display closing-title">
          Some art hangs on walls.
          <br />
          <em>Yours gets held.</em>
        </h2>
        <a href="#enquire" className="btn-paper" data-magnetic data-cursor="Book">
          Book your date
        </a>
      </div>
      <footer className="closing-foot">
        <p>© {new Date().getFullYear()} Mehendiism</p>
        <nav aria-label="Footer" className="closing-links">
          <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href="/colophon">Colophon</a>
          <a href="#artist">The artist</a>
          <a href="#learn">Classes</a>
        </nav>
      </footer>
    </section>
  );
}
