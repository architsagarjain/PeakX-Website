/* ─────────────────────────────────────────────────────────────
   Client stories, shown on the home page, /apply and /start in this order.
   Put media in /public/clients/ and reference it as "/clients/file.mp4".

   { type: "video", src: "/clients/neha.mp4", poster: "/clients/neha.webp",
     name: "Neha S.", meta: "Product manager, Pune", result: "−6.2 kg in 12 weeks" }
   { type: "photo", src: "/clients/ritu.webp", name: "Ritu K.", meta: "…", result: "−5 kg" }
   { type: "quote", quote: "Exact words from the client", name: "Ananya", meta: "…", result: "−7 kg" }

   - Only publish with the client's written consent.
   - Videos: vertical 9:16, under 30 s, ~720×1280 H.264 MP4 under 4 MB, plus a poster image.
   - Side-by-side before/after photos are included at the owner's request. Meta can reject ads whose
     landing page shows them; if that happens, remove the progress-photo entries and keep the messages.
   - Use the real result and timeframe. Never round up.
   Placeholder entries show an empty slot. Delete them once real stories are in.
   ───────────────────────────────────────────────────────────── */
export type Story =
  | { type: "video"; src: string; poster: string; name: string; meta?: string; result?: string }
  | { type: "photo"; src: string; name: string; meta?: string; result?: string }
  | { type: "quote"; quote: string; name: string; meta?: string; result?: string }
  // A story image Bhavika already posted on Instagram (it carries its own captions). alt = what it says.
  // caption: the key outcome, readable under the image (screenshot text is too small on phones)
  | { type: "shot"; src: string; alt: string; caption: string }
  | { type: "placeholder"; kind: "video" | "photo" | "quote" };

/* From Bhavika's Instagram highlights ("Transformations", "Client Wins"), resized to 720 px wide.
   Ones with Instagram-only "DM COACH" prompts were left out or cropped.
   Client messages come first: Meta reviews the page, and before/after photos should not lead it. */
export const stories: Story[] = [
  { type: "shot", src: "/clients/chaya.webp", caption: "Chaya: 5 inches off her waist in 3 months", alt: "Chaya's message to Bhavika: coaching was a game-changer; she went from 4,000 to 10,000 steps a day, built a sustainable lifestyle and lost 5 inches from her waist in 3 months." },
  { type: "shot", src: "/clients/akshara.webp", caption: "Akshara, dentist in the Gulf: 5 kg of fat in 90 days", alt: "Akshara's letter to Bhavika thanking her for 3 months of follow-ups and support. Akshara lost 5 kg of fat in 90 days while working as a dentist in the Gulf." },
  { type: "shot", src: "/clients/advaitha.webp", caption: "Advaitha, medical student: 68 kg to 63 kg", alt: "Advaitha's message: working with Bhavika was a great experience, with workout plans built around her schedule, practical diet advice and better sleep. A medical student, she went from 68 kg to 63 kg." },
  { type: "shot", src: "/clients/poornima.webp", caption: "Poornima: 69 kg to 64 kg in 5 weeks, plus a first 5K", alt: "Poornima's messages: she feels the change in many aspects of her life after 5 weeks. She went from 69 to 64 kg, ran a 5K for the first time and is preparing for the next one." },
  { type: "shot", src: "/clients/shruti.webp", caption: "Shruti, working professional: lost 4 kg despite PCOS", alt: "Shruti, a busy working professional: progress photos. She lost 4 kg despite having PCOS." },
  { type: "shot", src: "/clients/harmanpreet.webp", caption: "Harmanpreet, works in Canada: better posture, lower weight", alt: "Harmanpreet, who works in admin and lives in Canada: progress photos. She fixed her posture, improved her lifestyle and dropped weight." },
  { type: "shot", src: "/clients/divya.webp", caption: "Divya, NRI: lost weight and ran a 10K", alt: "Divya, an NRI who barely had time for herself: progress photos. She lost weight and ran a 10K marathon." },
  { type: "shot", src: "/clients/nidhi.webp", caption: "Nidhi, mother working in the USA: lost 6 kg", alt: "Nidhi, a mom and working professional in the USA: progress photos. She lost 6 kg while managing work, family and time zones." },
  { type: "shot", src: "/clients/manjot.webp", caption: "Manjot, PhD student: 62.7 kg to 57.5 kg", alt: "Manjot, a medical student pursuing her PhD and living away from home: progress photos, from 62.7 kg to 57.5 kg." },
];
