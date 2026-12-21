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
  // WhatsApp Business number, digits only with country code, e.g. "919876543210". Empty hides every
  // WhatsApp button (the /start page's "Questions? WhatsApp us" link and the form's fallback link).
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
};

/* Meta ads landing page (/start).
   Only real photos and video of Bhavika go here: the site's other imagery is AI-generated and shows a
   fictional woman, so it must never stand in for her. Leave a field "" until the real file exists;
   the hero is text-only when both photo and video are empty.
   - photo: portrait of Bhavika, ideally 4:5 or 9:16, at least 900 px wide (/public/media/bhavika/).
   - video: her intro, vertical 9:16 H.264 MP4 under 8 MB; the photo (or a first-frame still) is its poster.
   - aboutPhoto: a second photo for "Meet Bhavika"; falls back to the hero photo. */
export const landing = {
  // Both cropped from Bhavika's own Instagram highlights ("Coaching Style"), captions removed
  photo: "/media/bhavika/hero.webp", // reading on her terrace
  video: "", // e.g. "/media/bhavika/intro.mp4" (the photo becomes its poster)
  aboutPhoto: "/media/bhavika/at-work.webp", // at her desk
  // Shown once, beside the hero button. The other credentials live in "Meet Bhavika".
  // Trust pills under the hero button. Add an href (certificate, press link, Instagram highlight) to
  // make one a link to its evidence.
  proof: [
    { label: "500+ women coached", href: "" },
    { label: "ISSA certified coach", href: "" },
    { label: "Featured in Times Square, New York", href: "" },
  ],
  // The guide's name is a placeholder until Bhavika confirms its title.
  guideName: "Bhavika's fat-loss guide",
  // Offer box headline: "Worth {offerWorth}. Yours for ₹99." Only state a value you can stand behind.
  offerWorth: "₹10,000",
  // The offer box itemises what the ₹99 includes. Add each item's value (e.g. "₹2,000") to break down the
  // ₹10,000; empty values are simply not shown.
  offerItems: [
    { tag: "₹99", label: "30-minute discovery call with Bhavika", value: "" },
    { tag: "FREE", label: "Bhavika's fat-loss guide", value: "" },
    { tag: "FREE", label: "1 month of the PeakX Dashboard", value: "" },
  ],
  // Readable results shown above the form, transcribed from the client stories in lib/stories.ts
  results: [
    { name: "Akshara", who: "a dentist in the Gulf", outcome: "5 kg of fat in 90 days" },
    { name: "Chaya", who: "already training, with no progress before", outcome: "5 inches off her waist in 3 months" },
  ],
  conditions: ["PCOS", "Thyroid", "Postpartum"],
};

/* Guarantee terms shown under the conditions. Each line appears only once it's filled in, so add the
   real terms here (from Bhavika), never guesses. */
export const guarantee = {
  maxExtension: "", // e.g. "Up to 12 more weeks of coaching at no cost."
  howToClaim: "", // e.g. "Ask Bhavika at your week-12 review."
  ifNotMet: "", // e.g. "If the conditions aren't met, the guarantee doesn't apply."
};

export const faqs: { q: string; a: string }[] = [
  { q: "How much does coaching cost?", a: "Programmes run for 12, 24 or 48 weeks, and longer ones cost less per month. Bhavika explains the exact price on your discovery call, with no obligation to join." },
  { q: "Will I really keep eating rice and sweets?", a: "Yes. Your diet plan starts from the food you already eat, and you learn the portions that work for you." },
  { q: "How much weight can I lose in 12 weeks?", a: "Clients who complete every check-in typically lose 5–8 kg of fat in 12 weeks. If your goal is bigger, the 24-week programme is the realistic route, and it costs less per month." },
  { q: "Do I need a gym?", a: "No. Plans work at home with a pair of dumbbells, or in a gym. Tell Bhavika what you have access to on your discovery call." },
  { q: "I'm vegetarian, Jain or vegan. Will that work?", a: "Yes. Every diet plan is written for your preferences, including protein targets that work without meat." },
  { q: "I live in the US. Can I join?", a: "Yes. Many clients are in the US. Check-ins happen on WhatsApp and email, so time zones aren't a problem, and calls are scheduled at a time that suits you." },
  { q: "I have a medical condition. Can I still apply?", a: "Mention it in your application. Bhavika will tell you honestly on the call whether coaching is right for you, and may ask you to check with your doctor first." },
  { q: "What if I miss a week?", a: "Check in anyway. A bad week is information, not failure. Your plan gets adjusted and you keep going." },
];
