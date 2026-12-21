import { after, NextResponse } from "next/server";
import { sendCapiEvent } from "@/lib/meta-capi";
import { site } from "@/lib/config";

// Receives an application and forwards it to your webhook (Make.com, Zapier, Google Apps Script → Sheet…).
// Set WEBHOOK_URL in Vercel → Project → Settings → Environment Variables.

const MAX = 2000;
// The application form's fields, in the order they reach the webhook (and your sheet's columns)
const FIELDS = ["submitted_at", "name", "email", "phone", "age", "profession", "weight", "goal", "page", "utm"] as const;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 }); }

  const lead: Record<string, unknown> = {};
  for (const k of FIELDS) {
    const v = body?.[k];
    if (v === undefined) continue;
    lead[k] = typeof v === "string" ? v.slice(0, MAX) : v;
  }
  const email = String(lead.email ?? "");
  if (!lead.name || !lead.phone || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Name, a valid email and WhatsApp number are required" }, { status: 422 });
  }

  // Server copy of the browser's Lead event (Conversions API), sent after the response so it never slows the form.
  // Same event_id as the pixel, so Meta counts one Lead. Does nothing until META_CAPI_TOKEN is set.
  const eventId = typeof body.event_id === "string" ? body.event_id.slice(0, 80) : "";
  if (eventId) {
    const str = (v: unknown) => (typeof v === "string" ? v.slice(0, 500) : undefined);
    after(() => sendCapiEvent({
      name: "Lead",
      eventId,
      sourceUrl: `${site.url.replace(/^https:\/\/(?!www\.)/, "https://www.")}${str(lead.page) ?? "/"}`,
      email,
      phone: String(lead.phone),
      firstName: String(lead.name).split(" ")[0],
      fbp: str(body.fbp),
      fbc: str(body.fbc),
      ip: req.headers.get("x-forwarded-for")?.split(",")[0].trim(),
      userAgent: req.headers.get("user-agent") ?? undefined,
      custom: { content_name: "application" },
    }));
  }

  const hook = process.env.WEBHOOK_URL;
  if (!hook) {
    // No destination yet: keep the lead in the function logs so nothing is lost.
    console.log("PEAKX_LEAD", JSON.stringify(lead));
    return NextResponse.json({ ok: true, stored: "log" });
  }
  try {
    const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) });
    if (!r.ok) throw new Error(`Webhook responded ${r.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("PEAKX_LEAD_FAILED", (err as Error).message, JSON.stringify(lead));
    return NextResponse.json({ ok: false, error: "Could not save application" }, { status: 502 });
  }
}
