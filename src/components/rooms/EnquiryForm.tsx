"use client";

import { useEffect, useId, useState } from "react";
import { site } from "@/content/site";

const types = [
  { v: "bridal", label: "Bridal" },
  { v: "sangeet", label: "Sangeet" },
  { v: "festive", label: "Festive" },
  { v: "editorial", label: "Editorial" },
  { v: "everyday", label: "Everyday" },
  { v: "class", label: "A class" },
] as const;

type T = (typeof types)[number]["v"];

/**
 * Thirty seconds, five answers. Saves the enquiry to the studio's own
 * database (so nothing is lost if WhatsApp fails to open), then opens
 * WhatsApp with the message already written.
 */
export function EnquiryForm() {
  const uid = useId();
  const [type, setType] = useState<T>("bridal");
  const [date, setDate] = useState("");
  const [city, setCity] = useState("");
  const [hands, setHands] = useState(2);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const t = q.get("type");
    if (t && types.some((x) => x.v === t)) setType(t as T);
    const work = q.get("work");
    if (work) setNote((n) => n || `Something like the piece "${work}" in your gallery.`);
  }, []);

  const label = types.find((x) => x.v === type)?.label ?? type;
  const pretty = date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
    : "Not fixed yet";

  const message = [
    "Hello Mehendiism, I'd like to book.",
    `Occasion: ${label}`,
    `Date: ${pretty}`,
    `City: ${city || "-"}`,
    `Hands: ${hands}`,
    name && `Name: ${name}`,
    note && `Note: ${note}`,
  ]
    .filter(Boolean)
    .join("\n");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const hp = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value;
    setState("sending");
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 4000);
    let ok = false;
    try {
      const r = await fetch("/api/enquire", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ type, date, city, hands, name, note, website: hp }),
        signal: ctrl.signal,
      });
      ok = r.ok;
    } catch {}
    clearTimeout(t);
    if (site.whatsapp) {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
      setState("done");
    } else {
      setState(ok ? "done" : "error");
    }
  }

  if (state === "done") {
    return (
      <div className="enquiry-done" role="status">
        <p className="t-display enquiry-done-title">
          Your date is <em>on the wall.</em>
        </p>
        <p>
          We have your enquiry and will write back {site.whatsapp ? "on WhatsApp" : "soon"}. [TO CONFIRM: reply time]
        </p>
        <button type="button" className="t-placard enquiry-again" onClick={() => setState("idle")}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form className="enquiry" onSubmit={submit} aria-describedby={`${uid}-help`}>
      <fieldset className="enquiry-types">
        <legend className="enquiry-q">
          <span className="enquiry-n">01</span> What are we drawing for?
        </legend>
        <div className="chips">
          {types.map((t) => (
            <label key={t.v} className={`chip ${type === t.v ? "is-on" : ""}`}>
              <input
                type="radio"
                name="type"
                value={t.v}
                checked={type === t.v}
                onChange={() => setType(t.v)}
                className="sr-only"
              />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="enquiry-grid">
        <label className="field">
          <span className="enquiry-q">
            <span className="enquiry-n">02</span> The date
          </span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label className="field">
          <span className="enquiry-q">
            <span className="enquiry-n">03</span> The city
          </span>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Where is the event?"
            autoComplete="address-level2"
            maxLength={80}
          />
        </label>
        <div className="field">
          <span className="enquiry-q" id={`${uid}-hands`}>
            <span className="enquiry-n">04</span> How many hands
          </span>
          <div className="stepper" role="group" aria-labelledby={`${uid}-hands`}>
            <button type="button" onClick={() => setHands((h) => Math.max(1, h - 1))} aria-label="One fewer">
              −
            </button>
            <output aria-live="polite">{hands}</output>
            <button type="button" onClick={() => setHands((h) => Math.min(60, h + 1))} aria-label="One more">
              +
            </button>
          </div>
        </div>
        <label className="field">
          <span className="enquiry-q">
            <span className="enquiry-n">05</span> Your name
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            maxLength={80}
          />
        </label>
      </div>

      <label className="field">
        <span className="enquiry-q">
          <span className="enquiry-n">06</span> Anything we should know
        </span>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={2}
          maxLength={600}
          placeholder="A name to hide, a motif you love, a time of day."
        />
      </label>

      {/* Honeypot for bots. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

      <div className="enquiry-send">
        <button type="submit" className="btn-maroon" disabled={state === "sending"} data-magnetic data-cursor="Send">
          {state === "sending" ? "Sending…" : site.whatsapp ? "Continue on WhatsApp" : "Send enquiry"}
        </button>
        <p id={`${uid}-help`} className="enquiry-help">
          {site.whatsapp
            ? "Opens WhatsApp with your message written. You can edit it before sending."
            : "[TO CONFIRM: WhatsApp number. Until it is set, enquiries are saved and emailed to the studio.]"}
        </p>
        {state === "error" && (
          <p className="enquiry-error" role="alert">
            That did not go through. Please write to us on Instagram, @{site.instagram}.
          </p>
        )}
      </div>
    </form>
  );
}
