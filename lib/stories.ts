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
  // A client card: a square photo or a short quote, with one line under it (name on the left, result on the
  // right; keep the result under 18 characters so it stays on one line)
  | { type: "client"; name: string; result: string; photo: string; alt: string }
  | { type: "client"; name: string; result: string; quote: string }
  | { type: "placeholder"; kind: "video" | "photo" | "quote" };

/* From Bhavika's Instagram highlights ("Transformations", "Client Wins"). Photos are cropped to the picture
   itself. Quotes are exact words from the clients' WhatsApp messages: shorten by cutting, never by rewording. */
export const stories: Story[] = [
  { type: "client", name: "Shruti", result: "Lost 4 kg", photo: "/clients/shruti-photo.webp", alt: "Shruti's progress photos" },
  { type: "client", name: "Divya", result: "Ran a 10K", photo: "/clients/divya-photo.webp", alt: "Divya before coaching, and holding her 10K medal" },
  { type: "client", name: "Nidhi", result: "Lost 6 kg", photo: "/clients/nidhi-photo.webp", alt: "Nidhi's progress photos" },
  { type: "client", name: "Manjot", result: "Lost 5 kg", photo: "/clients/manjot-photo.webp", alt: "Manjot's progress photos, from 62.7 kg to 57.5 kg" },
  { type: "client", name: "Harmanpreet", result: "Better posture", photo: "/clients/harmanpreet-photo.webp", alt: "Harmanpreet's progress photos, standing taller" },
  { type: "client", name: "Chaya", result: "5 inches off waist", quote: "I'm the same person who couldn't even do one single pushup when I started, and today I can do five!" },
  { type: "client", name: "Akshara", result: "Lost 5 kg of fat", quote: "Anyone looking for a coach — Bhavika is absolutely the one to go to." },
  { type: "client", name: "Poornima", result: "Ran her first 5K", quote: "I can feel so many small transformations in different aspects of my life." },
  { type: "client", name: "Advaitha", result: "Lost 5 kg", quote: "Working with Bhavika has been a great experience." },
];
