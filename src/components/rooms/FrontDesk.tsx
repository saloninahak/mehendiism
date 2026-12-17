import { site } from "@/content/site";
import { EnquiryForm } from "./EnquiryForm";
import { RoomLabel } from "./RoomLabel";

/**
 * Gallery IX: The Front Desk. The emotion is relief: this part is easy.
 * Three steps, the bridal note, cities, the enquiry card, and the questions
 * everyone asks. Unknown facts stay [TO CONFIRM].
 */
const steps = [
  { n: "01", t: "Tell us the day", d: "Six short answers below. About thirty seconds." },
  { n: "02", t: "We talk it through", d: "Design, hands, timing and travel, on a call or in messages." },
  { n: "03", t: "The date is yours", d: "An advance holds it. [TO CONFIRM: amount]" },
];

const faq = [
  {
    q: "Do you travel for weddings?",
    a: `We are based in ${site.cities}. Travel to other cities is possible. [TO CONFIRM: cities, travel terms]`,
  },
  {
    q: "How long does bridal henna take?",
    a: "It depends on how far up the arm and whether feet are included. [TO CONFIRM: typical sitting time] Most brides have it done one or two days before the wedding, so the stain is at its darkest on the day.",
  },
  {
    q: "How do I get the darkest stain?",
    a: "Keep the paste on for as long as you comfortably can, keep your hands warm, and keep water away for the first day. You will get written aftercare on the day. [TO CONFIRM: the artist's own aftercare]",
  },
  {
    q: "Is the henna safe? Can I patch test?",
    a: "[TO CONFIRM: natural henna and ingredients] [TO CONFIRM: patch test before the day] Wherever you get henna done, avoid 'black henna': it can contain PPD, which can cause serious skin reactions.",
  },
  {
    q: "How far ahead should I book?",
    a: "Wedding season fills early. [TO CONFIRM: recommended lead time and advance policy]",
  },
];

export function FrontDesk() {
  return (
    <section id="enquire" className="desk-room" data-tone="light" aria-labelledby="desk-title">
      <div className="desk-inner">
        <header className="desk-head" data-reveal>
          <RoomLabel no="X" name="The Front Desk" />
          <h2 id="desk-title" className="t-display desk-title">
            The easy part.
            <br />
            <em>We promise.</em>
          </h2>
        </header>

        <ol className="steps" data-reveal>
          {steps.map((s) => (
            <li key={s.n}>
              <span className="t-display step-n">{s.n}</span>
              <p className="step-t">{s.t}</p>
              <p className="step-d">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="desk-grid">
          <div className="desk-card" data-reveal>
            <p className="t-placard text-maroon-700">Enquiry card</p>
            <EnquiryForm />
          </div>

          <aside className="desk-side" data-reveal>
            <div className="bridal-note">
              <p className="t-placard">For brides</p>
              <p className="t-display bridal-note-line">
                A limited number of brides each season, so every one gets the hours she deserves.
              </p>
              <p className="bridal-note-small">[TO CONFIRM: number of bridal bookings per season]</p>
            </div>
            <div className="cities">
              <p className="t-placard text-maroon-700">Cities</p>
              <p className="cities-list">{site.cities}</p>
            </div>
            <div className="faq">
              <p className="t-placard text-maroon-700">Questions people ask</p>
              {faq.map((f) => (
                <details key={f.q} className="faq-item">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
