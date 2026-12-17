import { mkdirSync } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

/**
 * Stores an enquiry in a local SQLite file (Node's built-in node:sqlite, no
 * native dependency) and, when SMTP is configured, emails the studio.
 *
 * Env:
 *   ENQUIRY_DB       path to the SQLite file (default ./data/enquiries.db)
 *   SMTP_URL         e.g. smtps://user:pass@smtp.example.com:465
 *   NOTIFY_EMAIL     where notifications go
 *   MAIL_FROM        sender address (defaults to NOTIFY_EMAIL)
 */

const TYPES = new Set(["bridal", "sangeet", "festive", "editorial", "everyday", "class"]);
const hits = new Map<string, number[]>();

function clean(v: unknown, max: number) {
  return typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b-\u001f]/g, "").trim().slice(0, max) : "";
}

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "slow down" }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  // Honeypot: pretend success for bots.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const type = clean(body.type, 20);
  if (!TYPES.has(type)) return NextResponse.json({ ok: false, error: "type" }, { status: 400 });
  const date = /^\d{4}-\d{2}-\d{2}$/.test(clean(body.date, 10)) ? clean(body.date, 10) : "";
  const hands = Math.min(60, Math.max(1, Number.parseInt(String(body.hands), 10) || 1));
  const e = {
    type,
    date,
    city: clean(body.city, 80),
    hands,
    name: clean(body.name, 80),
    note: clean(body.note, 600),
  };

  let stored = false;
  try {
    const { DatabaseSync } = await import("node:sqlite");
    // Vercel's filesystem is read-only except /tmp, and /tmp is wiped between instances.
    const file =
      process.env.ENQUIRY_DB ??
      (process.env.VERCEL ? "/tmp/enquiries.db" : path.join(process.cwd(), "data", "enquiries.db"));
    mkdirSync(path.dirname(file), { recursive: true });
    const db = new DatabaseSync(file);
    db.exec(`CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      type TEXT NOT NULL, date TEXT, city TEXT, hands INTEGER, name TEXT, note TEXT
    )`);
    db.prepare("INSERT INTO enquiries (type, date, city, hands, name, note) VALUES (?, ?, ?, ?, ?, ?)").run(
      e.type,
      e.date,
      e.city,
      e.hands,
      e.name,
      e.note,
    );
    db.close();
    stored = true;
  } catch (err) {
    console.error("[enquire] store failed", err);
  }

  let emailed = false;
  if (process.env.SMTP_URL && process.env.NOTIFY_EMAIL) {
    try {
      const nodemailer = await import("nodemailer");
      const t = nodemailer.createTransport(process.env.SMTP_URL);
      await t.sendMail({
        from: process.env.MAIL_FROM ?? process.env.NOTIFY_EMAIL,
        to: process.env.NOTIFY_EMAIL,
        subject: `New enquiry: ${e.type}${e.date ? `, ${e.date}` : ""}${e.city ? `, ${e.city}` : ""}`,
        text: [
          `Occasion: ${e.type}`,
          `Date: ${e.date || "not fixed"}`,
          `City: ${e.city || "-"}`,
          `Hands: ${e.hands}`,
          `Name: ${e.name || "-"}`,
          `Note: ${e.note || "-"}`,
        ].join("\n"),
      });
      emailed = true;
    } catch (err) {
      console.error("[enquire] email failed", err);
    }
  }

  // On Vercel without email, /tmp storage is temporary, so keep a copy in the function logs.
  if (process.env.VERCEL && !emailed) console.log("[enquire] received", JSON.stringify(e));

  const ok = stored || emailed;
  return NextResponse.json({ ok }, { status: ok ? 200 : 500 });
}
