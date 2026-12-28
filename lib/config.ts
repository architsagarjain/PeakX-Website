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
  // The 5-minute landscape (16:9) video on /start: after the booking form on phones, below the hero on
  // desktop. Plays only when tapped. src: a YouTube link (best for a video this long) or an MP4 in
  // /public/media/. poster: a 16:9 cover image, optional with YouTube. While src is "", a
  // "Video coming soon" box holds the space.
  introVideo: { src: "https://www.youtube.com/watch?v=OtFmdTT3U0Q", poster: "/media/bhavika/intro-video-cover.webp", title: "Watch Before You Book", length: "5 min" },
  // Shown once, beside the hero button. The other credentials live in "Meet Bhavika".
  // Trust pills under the hero button. Add an href (certificate, press link, Instagram highlight) to
  // make one a link to its evidence.
  proof: [
    { label: "500+ Women Coached", href: "" },
    { label: "880+ Bookings on Topmate", href: "" }, // her Topmate page showed 888 across all services, Dec 2026
    { label: "Featured in Times Square, New York", href: "" },
    { label: "ISSA-Certified Coach", href: "" },
  ],
  // The guide's name is a placeholder until Bhavika confirms its title.
  guideName: "Bhavika's fat-loss guide",
  // "Your ₹99 Discovery Call Includes" on /start, beside the form
  offerItems: [
    { tag: "₹99", title: "30 Minutes, One-on-One with Bhavika", body: "Talk through your goals, your routine and what's in your way." },
    { tag: "FREE", title: "Bhavika's Fat-Loss Guide", body: "Practical advice you can start using straight away." },
    { tag: "FREE", title: "A Month on the PeakX Dashboard", body: "Track your meals, workouts and progress in one place." },
  ],
  conditions: ["PCOS", "Thyroid", "Postpartum Fitness"],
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
