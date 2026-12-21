import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Check, ClipboardList, Dumbbell, MessageCircle, Repeat, UtensilsCrossed, Video } from "lucide-react";
import Image from "next/image";
import Logo from "@/components/site/logo";
import LpVideo from "@/components/site/lp-video";
import ApplyForm from "@/components/site/apply-form";
import Stories from "@/components/site/stories";
import MobileCta from "@/components/site/mobile-cta";
import { Faq, Guarantee } from "@/components/site/sections";
import { faqs, landing, site } from "@/lib/config";

/* Landing page for Meta ads (peakx.in/start). One job: get qualified women to apply and book the
   ₹99 call. No site navigation, the form high on the page, and the ads' promise carried into the hero.
   Not indexed, so it doesn't compete with the home page in search. */

export const metadata: Metadata = {
  title: "Get fit without giving up your favourite food | Coaching with Bhavika",
  description: "Online fat-loss coaching for women by Bhavika Agarwal, who has coached 500+ women. Apply in 3 minutes and book a 30-minute discovery call for ₹99.",
  alternates: { canonical: "/start" },
  openGraph: { url: "/start", title: "Get fit without giving up your favourite food · PeakX" },
};

const CTA = "Book my ₹99 discovery call";

const steps = [
  { icon: ClipboardList, when: "3 minutes", title: "Apply", body: "A few details about you and your goal." },
  { icon: CalendarCheck, when: "30 minutes · ₹99", title: "Discovery call", body: "A conversation, not a coaching session. Bhavika learns about your goal and routine and tells you honestly whether coaching will work for you." },
  { icon: Dumbbell, when: "After the call", title: "Choose your programme", body: "If it's a fit, she walks you through the programmes. She writes your plans only after you join." },
];

const reasons = [
  ["Keep your favourite food", "Pizza night and chole bhature stay on the menu. You learn how much to eat and what to pair them with."],
  ["Built around your day", "Train at home or in a gym for 30 to 45 minutes. Your plan works around your calendar, including the weeks you travel."],
  ["A coach every week", "With a weekly check-in and WhatsApp access, a bad week doesn't turn into a lost month."],
] as const;

const included = [
  { icon: Dumbbell, title: "Custom training plan", body: "Home or gym, matched to your level." },
  { icon: UtensilsCrossed, title: "Custom diet plan", body: "Veg, non-veg, egg, Jain or vegan." },
  { icon: Repeat, title: "Eating-out guide", body: "Canteens, weddings and travel." },
  { icon: CalendarCheck, title: "Weekly check-ins", body: "Your plan adjusted every week." },
  { icon: Video, title: "Form reviews", body: "Send a lift, get corrections." },
  { icon: MessageCircle, title: "WhatsApp access", body: "Ask anything, any day." },
];

const lpFaqs = [
  { q: "What happens on the ₹99 call?", a: "You talk to Bhavika for 30 minutes about your goal, your routine, your food and what has got in the way before. She reads your application beforehand. By the end she'll tell you honestly whether coaching will work for you, and if it will, she explains the programmes and what they cost. It's a discovery call, so your training and diet plans come later, once you join." },
  faqs[0],
  { q: "Why is the call ₹99 and not free?", a: "The fee keeps Bhavika's calendar for women who are ready to start, so each call gets her full attention. You also get her fat-loss guide and a month of the PeakX Dashboard free, whether or not you join coaching." },
  { q: "I have PCOS, thyroid issues or recently had a baby. Can you help?", a: "Yes. Bhavika coaches women with PCOS, thyroid conditions and new mothers, and builds your plan around it once you join. Tell her about it on your call. She may ask you to check with your doctor first." },
  faqs[1],
  faqs[3],
  faqs[5],
];

export default function StartPage() {
  return (
    <div className="lp">
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-8">
          <Logo className="h-7 sm:h-8" />
          <Link href="#apply" className="btn btn-green !hidden !min-h-[44px] !px-5 text-[0.9375rem] lg:!inline-flex">{CTA}</Link>
        </div>
      </header>

      <main id="main">
        {/* Hero: Bhavika's video, like the Reel that brought them here */}
        <section aria-labelledby="lp-title" className="relative isolate bg-black lg:pb-24 lg:pt-28">
          <div className="mx-auto grid max-w-[1320px] lg:grid-cols-[1fr_420px] lg:items-center lg:gap-20 lg:px-8">
            <div className="relative lg:order-2">
              {landing.video ? (
                <LpVideo src={landing.video} poster={landing.photo} className="h-[52svh] min-h-[290px] lg:aspect-[9/16] lg:h-auto lg:min-h-0 lg:rounded-[28px]" />
              ) : (
                <div className="relative h-[52svh] min-h-[290px] overflow-hidden bg-carbon lg:aspect-[9/16] lg:h-auto lg:min-h-0 lg:rounded-[28px]">
                  <Image src={landing.photo} alt="Bhavika Agarwal, PeakX coach" fill priority fetchPriority="high" sizes="(min-width: 1024px) 420px, 100vw" className="object-cover object-[50%_12%]" />
                </div>
              )}
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-[linear-gradient(0deg,#000,rgb(0_0_0/0))] lg:hidden" />
            </div>
            <div className="relative z-10 -mt-20 px-4 pb-12 sm:px-8 lg:order-1 lg:mt-0 lg:px-0 lg:pb-0">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-green sm:text-sm">1-on-1 coaching with Bhavika Agarwal</p>
              <h1 id="lp-title" className="t-display mt-3 max-w-[12ch] text-[clamp(2.1rem,6vw,5rem)] sm:mt-4">Get fit without giving up your favourite food.</h1>
              <p className="mt-4 max-w-[44ch] text-white/75 sm:mt-5 sm:text-lg">
                A workout and diet plan built around your routine, from a coach who has helped 500+ women. You won't need crash diets or hours in the gym.
              </p>
              <Link href="#apply" className="btn btn-green mt-5 w-full sm:mt-7 sm:w-auto">{CTA} <ArrowRight className="arrow h-4 w-4" aria-hidden /></Link>
              <ul aria-label="Why women trust Bhavika" className="mt-7 flex flex-wrap gap-2">
                {landing.proof.map((p) => (
                  <li key={p} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-white/80">
                    <Check className="h-4 w-4 text-green" aria-hidden />{p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* How it works, so the ₹99 step holds no surprises */}
        <section aria-labelledby="how-title" className="border-y border-white/10 bg-carbon py-14 sm:py-20">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
            <h2 id="how-title" className="t-display t-h3 text-white/90">How it works</h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {steps.map(({ icon: Icon, when, title, body }, i) => (
                <li key={title} className="grid grid-cols-[48px_1fr] gap-4 rounded-[22px] bg-carbon-2 p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-green text-ink"><Icon className="h-5 w-5" aria-hidden /></span>
                  <div>
                    <p className="text-sm font-semibold text-green">{i + 1}. {when}</p>
                    <h3 className="t-display t-h3 mt-1">{title}</h3>
                    <p className="mt-2 text-white/60">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* The offer: what ₹99 gets you, with a button straight into the form */}
        <section aria-labelledby="offer-title" className="bg-black pt-12 sm:pt-16">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
            <div className="max-w-[640px] rounded-[28px] border border-green/40 bg-[linear-gradient(160deg,#0d140d,#050805)] p-6 sm:p-8">
              <h2 id="offer-title" className="t-display text-[clamp(1.6rem,5.4vw,2.2rem)]">Worth {landing.offerWorth}. Yours for ₹99.</h2>
              <ul className="mt-5 grid gap-3">
                {[landing.guideName, "1 month of the PeakX Dashboard"].map((t) => (
                  <li key={t} className="flex items-center gap-4 text-lg">
                    <span className="shrink-0 rounded-full bg-green/15 px-3 py-1 text-xs font-bold tracking-[0.12em] text-green">FREE</span>{t}
                  </li>
                ))}
              </ul>
              <Link href="#apply" className="btn btn-green mt-6 w-full">Book your call for ₹99 <ArrowRight className="arrow h-4 w-4" aria-hidden /></Link>
            </div>
          </div>
        </section>

        {/* The application, with the reasons to trust it beside it */}
        <section id="apply" aria-labelledby="apply-title" className="scroll-mt-4 bg-black py-16 sm:py-24">
          {/* Phones: heading, form, then the extras. Desktop: heading and extras left, form right. */}
          <div className="mx-auto grid max-w-[1320px] gap-x-20 gap-y-8 px-4 sm:px-8 lg:grid-cols-[1fr_520px] lg:grid-rows-[auto_1fr]">
            <div className="lg:pt-6">
              <h2 id="apply-title" className="t-display t-h2 max-w-[12ch]">Tell Bhavika about you.</h2>
              <p className="mt-5 max-w-[46ch] text-lg text-white/65">Two short steps. Then pick a time for your 30-minute discovery call with Bhavika for ₹99.</p>
            </div>
            <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <ApplyForm id="start-apply" heading={CTA.replace("my ", "your ")} />
            </div>
            <div>
              <ul className="grid gap-3">
                {[
                  "Bhavika takes every call herself and reads your answers first",
                  "Plans built from Indian home food: veg, Jain, egg or non-veg",
                  "Miss your agreed target after doing the work? Coaching continues free",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-green text-ink"><Check className="h-3.5 w-3.5" aria-hidden /></span>{t}</li>
                ))}
              </ul>
              <p className="mt-8 text-sm font-semibold text-white/60">Plans for women with</p>
              <ul aria-label="Conditions Bhavika coaches" className="mt-2 flex flex-wrap gap-2">
                {landing.conditions.map((c) => (
                  <li key={c} className="rounded-full bg-green px-4 py-1.5 text-sm font-bold text-ink">{c}</li>
                ))}
              </ul>
              {site.whatsapp && (
                <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi Bhavika, I have a question before I book my call.")}`} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-2 font-semibold text-green underline-offset-4 hover:underline">
                  <MessageCircle className="h-5 w-5" aria-hidden /> Questions first? WhatsApp Bhavika's team
                </a>
              )}
              <ul aria-label="Credentials" className="mt-8 flex flex-wrap gap-2">
                {["Former national-level badminton player", "ISSA certified", "NASM / AFAA nutrition", "114K on Instagram"].map((c) => (
                  <li key={c} className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/75">{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Objections the ads raise: food, time, and why pay for a coach */}
        <section aria-labelledby="why-title" className="bg-paper py-20 text-ink sm:py-28">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
            <h2 id="why-title" className="t-display t-h2 max-w-[16ch]">Free plans are everywhere. Making one fit your life isn't.</h2>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {reasons.map(([t, b]) => (
                <div key={t} className="rounded-[24px] bg-white p-8">
                  <h3 className="t-display t-h3">{t}</h3>
                  <p className="mt-3 text-ink/65">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="inc-title" className="bg-black py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
            <h2 id="inc-title" className="t-display t-h2 max-w-[14ch]">What coaching includes, if you join</h2>
            <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {included.map(({ icon: Icon, title, body }) => (
                <li key={title} className="grid grid-cols-[44px_1fr] items-start gap-4 rounded-[20px] border border-white/12 p-5">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-green"><Icon className="h-5 w-5" aria-hidden /></span>
                  <div><h3 className="font-bold">{title}</h3><p className="text-white/60">{body}</p></div>
                </li>
              ))}
            </ul>
            <Link href="#apply" className="btn btn-green mt-10">{CTA} <ArrowRight className="arrow h-4 w-4" aria-hidden /></Link>
          </div>
        </section>

        <Stories />
        <div data-cta-zone><Guarantee /></div>
        <Faq items={lpFaqs} title="Before you book." />

        <section aria-labelledby="final-title" data-cta-zone className="bg-carbon py-20 text-center sm:py-28">
          <div className="mx-auto max-w-[760px] px-4 sm:px-8">
            <h2 id="final-title" className="t-display t-h2">You don't have to figure it out alone.</h2>
            <p className="mx-auto mt-5 max-w-[44ch] text-lg text-white/65">Apply in 3 minutes and talk to Bhavika 1-on-1 for ₹99.</p>
            <Link href="#apply" className="btn btn-green mt-8">{CTA} <ArrowRight className="arrow h-4 w-4" aria-hidden /></Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black pb-28 pt-10 text-sm text-white/65 md:pb-10">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-4 sm:px-8">
          <p>© {new Date().getFullYear()} PeakX · <a href="/privacy" className="underline-offset-4 hover:underline">Privacy policy</a> · <a href={site.instagram} target="_blank" rel="noopener" className="underline-offset-4 hover:underline">@fitwithbhavika</a></p>
          <p className="max-w-[70ch] text-xs">Coaching is not medical advice. Results vary between individuals and depend on following the plan. This site is not part of the Facebook or Instagram websites or Meta Platforms, Inc.</p>
        </div>
      </footer>
      <MobileCta label={CTA} />
    </div>
  );
}
