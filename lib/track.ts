type Fbq = (cmd: string, ev: string, data?: Record<string, unknown>, opts?: { eventID?: string }) => void;

/**
 * Fire a Meta Pixel event if the pixel is loaded. Safe to call anywhere on the client.
 * Standard events go through "track", anything else through "trackCustom". Pass eventID when the
 * server sends the same event through the Conversions API, so Meta counts it once.
 */
export function track(event: string, data?: Record<string, unknown>, eventID?: string) {
  if (typeof window === "undefined") return;
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  const standard = ["PageView", "ViewContent", "Lead", "InitiateCheckout", "Schedule", "Purchase", "SubmitApplication", "Contact"];
  try { fbq?.(standard.includes(event) ? "track" : "trackCustom", event, data, eventID ? { eventID } : undefined); } catch { /* ignore */ }
}

/** The Meta browser cookies the Conversions API uses to match a server event to the visitor. */
export function metaCookies(): { fbp?: string; fbc?: string } {
  if (typeof document === "undefined") return {};
  const get = (name: string) => document.cookie.split("; ").find((c) => c.startsWith(`${name}=`))?.split("=")[1];
  let fbc = get("_fbc");
  // No _fbc cookie yet but the visitor came from an ad: build it from fbclid, as the pixel would
  const fbclid = new URLSearchParams(window.location.search).get("fbclid");
  if (!fbc && fbclid) fbc = `fb.1.${Date.now()}.${fbclid}`;
  return { fbp: get("_fbp"), fbc };
}
