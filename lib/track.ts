type Fbq = (cmd: string, ev: string, data?: Record<string, unknown>, opts?: { eventID?: string }) => void;

/**
 * Test visits: automated browsers, and any browser that has opened a page with ?notrack=1 (remembered;
 * ?notrack=0 turns tracking back on). The pixel and Clarity don't load for them. The expression is
 * shared with the inline tracker scripts.
 */
export const TEST_VISIT_JS = `(function(){try{var q=new URLSearchParams(location.search).get("notrack");if(q==="1")localStorage.setItem("peakx_notrack","1");if(q==="0")localStorage.removeItem("peakx_notrack");return navigator.webdriver===true||q==="1"||localStorage.getItem("peakx_notrack")==="1"}catch(e){return navigator.webdriver===true}})()`;

export function isTestVisit() {
  try { return navigator.webdriver === true || localStorage.getItem("peakx_notrack") === "1"; } catch { return false; }
}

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
