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
  { icon: ClipboardList, when: "3 minutes", title: "Apply", body: "A few quick details about you." },
  { icon: CalendarCheck, when: "30 minutes · ₹99", title: "Discovery call", body: "Talk through your goal and routine with Bhavika." },
  { icon: Dumbbell, when: "After the call", title: "Choose your programme", body: "Join only if it's right for you." },
];

const reasons = [
  ["Keep your favourite food", "Pizza night and chole bhature stay on the menu."],
  ["Built around your day", "30 to 45 minutes, at home or in a gym."],
  ["A coach every week", "Weekly check-ins and WhatsApp access."],
] as const;

const included = [
  { icon: Dumbbell, title: "Custom training plan" },
  { icon: UtensilsCrossed, title: "Custom diet plan" },
  { icon: Repeat, title: "Eating-out guide" },
  { icon: CalendarCheck, title: "Weekly check-ins" },
  { icon: Video, title: "Form reviews" },
  { icon: MessageCircle, title: "WhatsApp access" },
];

const lpFaqs = [
  { q: "What happens on the ₹99 call?", a: "You talk to Bhavika for 30 minutes about your goal and routine. She tells you honestly whether coaching will work for you and, if it will, explains the programmes. Your plans come later, once you join." },
  faqs[0],
  { q: "Why is the call ₹99 and not free?", a: "The fee keeps Bhavika's calendar for women who are ready to start, so each call gets her full attention. You also get her fat-loss guide and a month of the PeakX Dashboard free, whether or not you join coaching." },
  faqs[1],
  faqs[3],
  faqs[5],
  { q: "I have PCOS, thyroid issues or recently had a baby. Can you help?", a: "Yes. Bhavika coaches women with PCOS, thyroid conditions and new mothers, and builds your plan around it once you join. Tell her about it on your call. She may ask you to check with your doctor first." },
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
                Bhavika builds your workout and diet plan around your routine, without banning your favourite meals. She has coached 500+ women.
              </p>
              <Link href="#apply" className="btn btn-green mt-5 w-full sm:mt-7 sm:w-auto">{CTA} <ArrowRight className="arrow h-4 w-4" aria-hidden /></Link>
              <p className="mt-3 text-sm text-white/70">30-minute call with Bhavika · 3-minute application · No plan or obligation on the call</p>
              <ul aria-label="Why women trust Bhavika" className="mt-6 flex flex-wrap gap-2">
                {landing.proof.map(({ label, href }) => (
                  <li key={label} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-white/80">
                    <Check className="h-4 w-4 text-green" aria-hidden />
                    {href ? <a href={href} target="_blank" rel="noopener" className="underline underline-offset-4">{label}</a> : label}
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
            <div className="grid gap-6 rounded-[28px] border border-green/40 bg-[linear-gradient(160deg,#0d140d,#050805)] p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-12 lg:p-10">
              <h2 id="offer-title" className="t-display text-[clamp(1.6rem,5.4vw,2.6rem)]">Worth {landing.offerWorth}. Yours for ₹99.</h2>
              <div>
                <ul className="grid gap-3">
                  {landing.offerItems.map(({ label, tag, value }) => (
                    <li key={label} className="flex items-center gap-4 text-lg">
                      <span className="w-[4.5rem] shrink-0 rounded-full bg-green/15 py-1 text-center text-xs font-bold tracking-[0.12em] text-green">{tag}</span>
                      <span className="flex-1">{label}</span>
                      {value && <span className="text-white/70">{value}</span>}
                    </li>
                  ))}
                </ul>
                <Link href="#apply" className="btn btn-green mt-6 w-full">Book your call for ₹99 <ArrowRight className="arrow h-4 w-4" aria-hidden /></Link>
              </div>
            </div>
          </div>
        </section>

        {/* The application, with the reasons to trust it beside it */}
        <section id="apply" aria-labelledby="apply-title" className="scroll-mt-4 bg-black py-16 sm:py-24">
          {/* Phones: heading, form, then the extras. Desktop: heading and extras left, form right. */}
          <div className="mx-auto grid max-w-[1320px] gap-x-20 gap-y-8 px-4 sm:px-8 lg:grid-cols-[1fr_520px] lg:grid-rows-[auto_1fr]">
            <div className="lg:pt-6">
              <h2 id="apply-title" className="t-display t-h2 max-w-[12ch]">Tell Bhavika about you.</h2>
              <p className="mt-5 max-w-[46ch] text-lg text-white/65">Two short steps, then pick a time for your call.</p>
              <p className="mt-6 max-w-[52ch] rounded-2xl border border-white/15 p-4 text-[0.9375rem] text-white/80">
                PeakX is a paid 1-on-1 coaching programme, not a free plan. Your ₹99 covers the 30-minute discovery call only; programme options and prices are explained on the call, with no obligation to join.
              </p>
              <ul aria-label="Client results" className="mt-6 grid gap-3 sm:grid-cols-2">
                {landing.results.map((r) => (
                  <li key={r.name} className="rounded-2xl bg-carbon-2 p-4">
                    <p className="t-display text-xl text-green">{r.outcome}</p>
                    <p className="mt-1 text-sm text-white/80"><span className="font-bold text-white">{r.name}</span>, {r.who}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-white/65">Results vary between people and depend on following the plan.</p>
            </div>
            <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <ApplyForm id="start-apply" heading={CTA.replace("my ", "your ")} />
            </div>
            <div>
              <ul className="grid gap-3">
                {[
                  "Bhavika takes every call herself and reads your answers first.",
                  "Meal plans built from Indian home food: veg, Jain, egg or non-veg.",
                  "Follow the plan and still miss your 12-week target? Coaching continues at no cost.",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-green text-ink"><Check className="h-3.5 w-3.5" aria-hidden /></span>{t}</li>
                ))}
              </ul>
              <p className="mt-8 text-sm font-semibold text-white/70">Bhavika also coaches women with</p>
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
            </div>
          </div>
        </section>

        {/* Objections the ads raise: food, time, and why pay for a coach */}
        <section aria-labelledby="why-title" className="bg-paper py-14 text-ink sm:py-20">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
            <h2 id="why-title" className="t-display t-h2 max-w-[16ch]">Free plans are everywhere. Making one fit your life isn't.</h2>
            <div className="mt-8 grid gap-3 md:grid-cols-3">
              {reasons.map(([t, b]) => (
                <div key={t} className="rounded-[20px] bg-white p-6">
                  <h3 className="t-display t-h3">{t}</h3>
                  <p className="mt-2 text-ink/70">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="inc-title" className="bg-black py-14 sm:py-20">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
            <h2 id="inc-title" className="t-display t-h2 max-w-[14ch]">If you join, you get</h2>
            <ul className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-3">
              {included.map(({ icon: Icon, title }) => (
                <li key={title} className="flex items-center gap-3 rounded-2xl border border-white/12 p-4 font-semibold">
                  <Icon className="h-5 w-5 shrink-0 text-green" aria-hidden />{title}
                </li>
              ))}
            </ul>
            <Link href="#apply" className="btn btn-green mt-8 w-full sm:w-auto">{CTA} <ArrowRight className="arrow h-4 w-4" aria-hidden /></Link>
          </div>
        </section>

        <Stories compact />
        <div data-cta-zone><Guarantee /></div>
        <Faq items={lpFaqs} title="Before you book." />

        <section aria-labelledby="final-title" data-cta-zone className="bg-carbon py-14 text-center sm:py-20">
          <div className="mx-auto max-w-[760px] px-4 sm:px-8">
            <h2 id="final-title" className="t-display t-h2">You don't have to figure it out alone.</h2>
            <p className="mx-auto mt-5 max-w-[44ch] text-lg text-white/65">Talk to Bhavika 1-on-1 for ₹99.</p>
            <Link href="#apply" className="btn btn-green mt-8">{CTA} <ArrowRight className="arrow h-4 w-4" aria-hidden /></Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black pb-28 pt-10 text-sm text-white/65 md:pb-10">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-4 sm:px-8">
          <p>© {new Date().getFullYear()} PeakX, Bengaluru, India · <a href={`mailto:${site.email}`} className="underline-offset-4 hover:underline">{site.email}</a> · <a href="/privacy" className="underline-offset-4 hover:underline">Privacy policy</a> · <a href={site.instagram} target="_blank" rel="noopener" className="underline-offset-4 hover:underline">@fitwithbhavika</a></p>
          <p className="max-w-[70ch] text-xs">Coaching is not medical advice. Results vary between individuals and depend on following the plan. This site is not part of the Facebook or Instagram websites or Meta Platforms, Inc.</p>
        </div>
      </footer>
      <MobileCta label={CTA} />
    </div>
  );
}
