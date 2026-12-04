import { NextResponse } from "next/server";

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9][0-9\s-]{7,17}$/;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const str = (k: string, max: number) => String(body[k] ?? "").trim().slice(0, max);
  const name = str("name", 100);
  const method = body.method === "phone" ? "phone" : "email";
  const email = str("email", 200);
  const phone = str("phone", 30);
  const topic = str("topic", 100);
  const message = str("message", 1000);

  // Honeypot: pretend nothing happened for bots, but do not forward.
  if (str("website", 200)) return NextResponse.json({ ok: true });

  if (!name || body.consent !== true) return NextResponse.json({ error: "invalid" }, { status: 400 });
  if (method === "email" && !EMAIL_RE.test(email)) return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  if (method === "phone" && !PHONE_RE.test(phone)) return NextResponse.json({ error: "invalid_phone" }, { status: 400 });

  // Never report success unless the enquiry actually reached a destination.
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, method, email, phone, topic, message, receivedAt: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error("upstream");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
}
