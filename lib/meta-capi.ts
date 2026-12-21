import { createHash } from "node:crypto";
import { site } from "@/lib/config";

/*
 * Meta Conversions API: sends a server-side copy of a pixel event, so ad blockers and iOS don't hide it
 * from Meta. Turned on by META_CAPI_TOKEN (Events Manager → the PeakX dataset → Settings → Conversions
 * API → Generate access token) in Vercel. META_TEST_EVENT_CODE, if set, sends events to the
 * "Test events" tab instead of counting them. The browser sends the same event with the same event ID,
 * and Meta keeps one of the two.
 */

const sha = (v: string) => createHash("sha256").update(v).digest("hex");

export interface CapiEvent {
  name: string;
  eventId: string;
  sourceUrl: string;
  email?: string;
  phone?: string;
  firstName?: string;
  fbp?: string;
  fbc?: string;
  ip?: string;
  userAgent?: string;
  custom?: Record<string, unknown>;
}

export const capiConfigured = () => Boolean(process.env.META_CAPI_TOKEN && site.metaPixelId);

export async function sendCapiEvent(e: CapiEvent): Promise<void> {
  const token = process.env.META_CAPI_TOKEN;
  if (!token || !site.metaPixelId) return;
  // Meta's matching rules: trimmed lowercase email; phone as digits only, with country code
  const user_data: Record<string, unknown> = {
    ...(e.email && { em: [sha(e.email.trim().toLowerCase())] }),
    ...(e.phone && { ph: [sha(e.phone.replace(/\D/g, ""))] }),
    ...(e.firstName && { fn: [sha(e.firstName.trim().toLowerCase())] }),
    ...(e.fbp && { fbp: e.fbp }),
    ...(e.fbc && { fbc: e.fbc }),
    ...(e.ip && { client_ip_address: e.ip }),
    ...(e.userAgent && { client_user_agent: e.userAgent }),
  };
  const body = {
    data: [{
      event_name: e.name,
      event_time: Math.floor(Date.now() / 1000),
      event_id: e.eventId,
      action_source: "website",
      event_source_url: e.sourceUrl,
      user_data,
      ...(e.custom && { custom_data: e.custom }),
    }],
    ...(process.env.META_TEST_EVENT_CODE && { test_event_code: process.env.META_TEST_EVENT_CODE }),
  };
  try {
    const r = await fetch(`https://graph.facebook.com/v21.0/${site.metaPixelId}/events?access_token=${encodeURIComponent(token)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!r.ok) console.error("META_CAPI_FAILED", r.status, (await r.text()).slice(0, 300));
  } catch (err) {
    console.error("META_CAPI_FAILED", (err as Error).message);
  }
}
