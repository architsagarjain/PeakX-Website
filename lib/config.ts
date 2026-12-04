/* ─────────────────────────────────────────────────────────────
   PeakX settings — edit before going live.
   ───────────────────────────────────────────────────────────── */
export const site = {
  url: "https://peakx.in",
  name: "PeakX",
  coach: "Bhavika Agarwal",
  instagram: "https://www.instagram.com/fitwithbhavika/",
  instagramBrand: "https://www.instagram.com/peakx_fit/",
  email: "hello@peakx.in",

  // Meta Pixel ID from Events Manager. Leave "" to switch the pixel off.
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "1136156435841936",
  // Microsoft Clarity project ID (session recordings and heatmaps). Leave "" to switch it off.
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID ?? "zgymmu66zb",
  // Where qualified applicants book their discovery call (Calendly, Cal.com…).
  bookingUrl: "https://topmate.io/fitwithbhavika/1601092",
  // Free guide for people who aren't ready yet.
  leadMagnetUrl: process.env.NEXT_PUBLIC_LEAD_MAGNET_URL ?? "https://www.instagram.com/fitwithbhavika/",
  // WhatsApp Business number, digits only with country code, e.g. "919876543210". Empty hides every
  // WhatsApp button (the /start page's "Questions? WhatsApp us" link and the form's fallback link).
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
};

/* Meta ads landing page (/start). Bhavika's video: vertical 9:16, H.264 MP4, ideally under 8 MB,
   plus a poster image (first frame) of the same size. Put both in /public/media/bhavika/.
   Until they're added, the page plays the site's hero film instead. */
export const landing = {
  video: { src: "/media/hero-m.mp4", poster: "/media/hero-poster-m.webp" },
  // video: { src: "/media/bhavika/intro.mp4", poster: "/media/bhavika/intro-poster.webp" },
  proof: ["500+ women coached", "Featured in Times Square, New York", "ISSA certified coach"],
  // What every ₹99 call includes, joined or not. PLACEHOLDER: put the guide's real name here.
  callIncludes: ["Bhavika's fat-loss guide, free", "1 month of the PeakX Dashboard, free"],
  conditions: ["PCOS", "Thyroid", "Postpartum"],
};

export const faqs: { q: string; a: string }[] = [
  { q: "How much does coaching cost?", a: "It depends on the length of your program: 12, 24 or 48 weeks. Longer programs cost less per month. Bhavika walks you through the options on your discovery call, and part-payment is available." },
  { q: "Will I really keep eating rice and sweets?", a: "Yes. Your diet plan is built from the food you already eat. You learn portions and balance, not a list of banned foods." },
  { q: "How much weight can I lose in 12 weeks?", a: "Clients who complete every check-in typically lose 5–8 kg of fat in 12 weeks. If your goal is bigger, the 24-week program is the realistic route, and it costs less per month." },
  { q: "Do I need a gym?", a: "No. Plans work at home with a pair of dumbbells, or in a gym. Tell us what you have access to in your application." },
  { q: "I'm vegetarian, Jain or vegan. Will that work?", a: "Yes. Every diet plan is written for your preferences, including protein targets that work without meat." },
  { q: "I live in the US. Can I join?", a: "Yes. Many clients are in the US. Check-ins happen on WhatsApp and email, so time zones aren't a problem, and calls are scheduled at a time that suits you." },
  { q: "I have a medical condition. Can I still apply?", a: "Mention it in your application. Bhavika will tell you honestly on the call whether coaching is right for you, and may ask you to check with your doctor first." },
  { q: "What if I miss a week?", a: "Check in anyway. A bad week is information, not failure. Your plan gets adjusted and you keep going." },
];
