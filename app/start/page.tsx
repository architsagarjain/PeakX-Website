import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarCheck, Check, ClipboardList, Dumbbell, LayoutDashboard, MessageCircle, PhoneCall, Repeat, UtensilsCrossed, Video } from "lucide-react";
import Logo from "@/components/site/logo";
import LpVideo from "@/components/site/lp-video";
import ApplyForm from "@/components/site/apply-form";
import Stories from "@/components/site/stories";
import MobileCta from "@/components/site/mobile-cta";
import { Faq, Guarantee } from "@/components/site/sections";
import { faqs, landing, site } from "@/lib/config";

/* Landing page for Meta ads (peakx.in/start), designed for phones first. One job: get women to apply,
   then choose a slot and pay ₹99 for a discovery call with Bhavika on Topmate. No site navigation,
   the offer and the form high on the page, and only real photos of Bhavika (see `landing` in lib/config). */

export const metadata: Metadata = {
  title: "Get fit without giving up your favourite food | Coaching with Bhavika",
  description: "Online fat-loss coaching for women by Bhavika Agarwal, who has coached 500+ women. Apply in 3 minutes and book a 30-minute discovery call for ₹99.",
  alternates: { canonical: "/start" },
  openGraph: { url: "/start", title: "Get fit without giving up your favourite food · PeakX" },
};

const CTA = "Book my ₹99 discovery call";

const includes = [
  { icon: PhoneCall, title: "30-minute personal discovery call with Bhavika", body: "A one-on-one conversation to understand your goals, routine and fitness preferences." },
  { icon: BookOpen, title: landing.guideName, body: "A free resource to help you understand sustainable fitness and nutrition." },
  { icon: LayoutDashboard, title: "One month of PeakX Dashboard", body: "Complimentary access to the PeakX Dashboard." },
];

const steps = [
  { icon: ClipboardList, title: "Apply", body: "Answer a few simple questions about your routine and fitness goals. Takes about 3 minutes." },
  { icon: PhoneCall, title: "Discovery call", body: "Speak with Bhavika for 30 minutes. She'll understand your goals and routine, answer your questions and help you decide whether coaching is right for you." },
  { icon: Dumbbell, title: "Choose your programme", body: "If coaching is a good fit, Bhavika will explain the available programmes and pricing. Your personalised plans are created once you join." },
];

const reasons = [
  ["Keep your favourite food", "Chole bhature, pizza night, Sunday biryani. Learn portions and balance instead of following a list of banned foods."],
  ["Built around your day", "Home or gym, 30–45 minutes. Your plan fits your calendar, kitchen and travel."],
  ["A coach every week", "Weekly check-ins and WhatsApp access, so a difficult week doesn't turn into a lost month."],
] as const;

const coaching = [
  { icon: Dumbbell, title: "Custom training plan", body: "Home or gym, matched to your level and equipment." },
  { icon: UtensilsCrossed, title: "Custom diet plan", body: "Built around the food you enjoy: veg, Jain, egg or non-veg." },
  { icon: Repeat, title: "Eating-out guide", body: "What to order at canteens, weddings and while travelling." },
  { icon: CalendarCheck, title: "Weekly check-ins", body: "Your progress reviewed and your plan adjusted every week." },
  { icon: Video, title: "Form reviews", body: "Send a video of your lifts and get corrections." },
  { icon: MessageCircle, title: "WhatsApp access", body: "Ask questions between check-ins, any day." },
];

const credentials = [
  "Former national-level badminton player",
  "ISSA certified coach",
  "NASM and AFAA nutrition credentials",
];

const lpFaqs = [
  { q: "What happens on the ₹99 call?", a: "It's a 30-minute discovery call, not a coaching session. Bhavika reviews your answers beforehand, then talks with you about your goals, routine, food and what has held you back, answers your questions, and tells you honestly whether coaching is right for you." },
  { q: "Does paying ₹99 commit me to a programme?", a: "No. The ₹99 is for the discovery call only. If coaching is a good fit, Bhavika explains the programmes and pricing at the end of the call, and the decision is yours." },
  { q: "How do I book and pay?", a: "After the application, you're taken to Bhavika's booking page on Topmate. There you choose a time that suits you and pay ₹99 (INR). Your call is confirmed once the payment goes through." },
  { q: "Why is the call ₹99 and not free?", a: "It keeps Bhavika's calendar for women who are serious about starting, so she can give every call her full attention. You also get her fat-loss guide and one month of PeakX Dashboard, whether or not you join coaching." },
  faqs[0],
  { q: "I have PCOS, thyroid issues or recently had a baby. Can you help?", a: "Yes. Bhavika coaches women with PCOS, thyroid conditions and after pregnancy, and builds your plan around it once you join. Mention it on your call. She may ask you to check with your doctor first." },
  faqs[1],
  faqs[3],
  faqs[5],
];

const hasMedia = Boolean(landing.photo || landing.video);
const aboutPhoto = landing.aboutPhoto || landing.photo;

function Includes({ className }: { className?: string }) {
  return (
    <section aria-labelledby="inc99-title" className={className}>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <h2 id="inc99-title" className="t-display text-[clamp(1.6rem,4vw,2.4rem)]">Your ₹99 call includes</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-3">
          {includes.map(({ icon: Icon, title, body }) => (
            <li key={title} className="grid grid-cols-[44px_1fr] gap-4 rounded-[20px] border border-white/12 bg-carbon p-5">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-green text-ink"><Icon className="h-5 w-5" aria-hidden /></span>
              <div>
                <h3 className="font-bold leading-snug">{title}</h3>
                <p className="mt-1 text-[0.9375rem] text-white/70">{body}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[0.9375rem] text-white/75">You get both free bonuses whether or not you decide to join coaching.</p>
      </div>
    </section>
  );
}

export default function StartPage() {
  return (
    <div className="lp">
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-8">
          <Logo className="h-6 sm:h-8" />
          <Link href="#apply" className="btn btn-green !hidden !min-h-[44px] !px-5 text-[0.9375rem] lg:!inline-flex">{CTA}</Link>
        </div>
      </header>

      <main id="main">
        {/* Hero: the ad's promise, the ₹99 offer and the button, all on the first phone screen */}
        <section aria-labelledby="lp-title" data-cta-zone className="relative isolate overflow-hidden bg-black pb-10 lg:pb-20">
          <div aria-hidden className="absolute -right-24 -top-24 h-[140%] w-[2px] -rotate-[38deg] bg-green/40" />
          <div className={`mx-auto grid max-w-[1320px] lg:items-center lg:gap-16 lg:px-8 lg:pt-28 ${hasMedia ? "lg:grid-cols-[1fr_420px]" : "lg:grid-cols-[1fr_460px]"}`}>
            {hasMedia && (
              <div className="relative lg:order-2">
                {landing.video ? (
                  <LpVideo src={landing.video} poster={landing.photo || ""} className="h-[38svh] min-h-[240px] lg:aspect-[4/5] lg:h-auto lg:min-h-0 lg:rounded-[28px]" />
                ) : (
                  <div className="relative h-[38svh] min-h-[240px] overflow-hidden bg-carbon lg:aspect-[4/5] lg:h-auto lg:min-h-0 lg:rounded-[28px]">
                    <Image src={landing.photo} alt="Bhavika Agarwal, PeakX coach" fill priority fetchPriority="high" sizes="(min-width: 1024px) 420px, 100vw" className="object-cover object-[50%_12%]" />
                  </div>
                )}
                <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(0deg,#000,rgb(0_0_0/0))] lg:hidden" />
              </div>
            )}
            <div className={`relative z-10 px-4 sm:px-8 lg:order-1 lg:px-0 ${hasMedia ? "-mt-10 lg:mt-0" : "pt-20 sm:pt-24 lg:pt-0"}`}>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-green sm:text-sm">1-on-1 coaching with Bhavika Agarwal</p>
              <h1 id="lp-title" className="t-display mt-3 max-w-[14ch] text-[clamp(2rem,8.4vw,4.6rem)]">Get fit without giving up your favourite food.</h1>
              <p className="mt-4 max-w-[46ch] text-white/80 sm:text-lg">
                A workout and nutrition plan built around your routine, by a coach who has helped 500+ women. No crash diets, no hours in the gym.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <span className="t-display text-[2.4rem] leading-none text-green">₹99</span>
                <p className="text-[0.9375rem] font-semibold leading-snug">30-minute discovery call<br />with Bhavika</p>
              </div>
              <p className="mt-2 max-w-[44ch] text-sm text-white/75">Plus her free fat-loss guide and one month of PeakX Dashboard.</p>
              <Link href="#apply" className="btn btn-green mt-5 w-full sm:w-auto">{CTA} <ArrowRight className="arrow h-4 w-4" aria-hidden /></Link>
              <ul aria-label="Why women trust Bhavika" className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                {landing.proof.map((p) => (
                  <li key={p} className="inline-flex items-center gap-1.5 text-sm text-white/85"><Check className="h-4 w-4 text-green" aria-hidden />{p}</li>
                ))}
              </ul>
            </div>
            {!hasMedia && (
              // Desktop, no photo yet: the offer sits beside the headline (phones get it as the next section)
              <div className="hidden rounded-[28px] border border-white/12 bg-carbon p-8 lg:block">
                <p className="t-display text-2xl">Your ₹99 call includes</p>
                <ul className="mt-6 grid gap-5">
                  {includes.map(({ icon: Icon, title, body }) => (
                    <li key={title} className="grid grid-cols-[44px_1fr] gap-4">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-green text-ink"><Icon className="h-5 w-5" aria-hidden /></span>
                      <div><p className="font-bold leading-snug">{title}</p><p className="mt-1 text-[0.9375rem] text-white/70">{body}</p></div>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-white/12 pt-5 text-[0.9375rem] text-white/75">You get both free bonuses whether or not you decide to join coaching.</p>
              </div>
            )}
          </div>
        </section>

        <Includes className={`border-t border-white/10 bg-black py-12 sm:py-16 ${hasMedia ? "" : "lg:hidden"}`} />

        {/* How it works: what the ₹99 buys, and what comes after */}
        <section aria-labelledby="how-title" className="border-y border-white/10 bg-carbon py-14 sm:py-20">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
            <h2 id="how-title" className="t-display text-[clamp(1.6rem,4vw,2.4rem)]">How it works</h2>
            <ol className="relative mt-8 grid gap-8 md:grid-cols-3 md:gap-6">
              <span aria-hidden className="absolute bottom-6 left-[21px] top-6 w-px bg-green/40 md:left-6 md:right-6 md:top-[22px] md:bottom-auto md:h-px md:w-auto" />
              {steps.map(({ icon: Icon, title, body }, i) => (
                <li key={title} className="relative grid grid-cols-[44px_1fr] gap-4 md:grid-cols-1">
                  <span className="relative grid h-11 w-11 place-items-center rounded-full bg-green text-ink"><Icon className="h-5 w-5" aria-hidden /></span>
                  <div>
                    <p className="text-sm font-semibold text-green">Step {i + 1}</p>
                    <h3 className="t-display t-h3 mt-1">{title}</h3>
                    <p className="mt-2 max-w-[42ch] text-white/75">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-10 rounded-2xl border border-white/12 p-4 text-[0.9375rem] text-white/80">
              The ₹99 is for the discovery call only. It isn't a commitment to buy a coaching programme.
            </p>
          </div>
        </section>

        {/* The application. Phones: heading, form, then the reminders. Desktop: reminders left, form right. */}
        <section id="apply" aria-labelledby="apply-title" className="scroll-mt-4 bg-black py-14 sm:py-24">
          <div className="mx-auto grid max-w-[1320px] gap-x-20 gap-y-8 px-4 sm:px-8 lg:grid-cols-[1fr_520px] lg:grid-rows-[auto_1fr]">
            <div className="lg:pt-6">
              <h2 id="apply-title" className="t-display text-[clamp(1.9rem,5vw,3.6rem)] max-w-[16ch]">Tell Bhavika a little about yourself.</h2>
              <p className="mt-4 max-w-[46ch] text-lg text-white/75">Just a few details to help Bhavika understand your goals before your call.</p>
            </div>
            <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <ApplyForm id="start-apply" heading="Book your ₹99 discovery call" />
            </div>
            <div>
              <p className="rounded-2xl border border-green/40 p-4 text-[0.9375rem]">
                <span className="font-bold text-green">₹99 · 30-minute discovery call.</span>{" "}
                <span className="text-white/80">Includes {landing.guideName.replace("Bhavika's", "her")} and one month of PeakX Dashboard, free, whether or not you join.</span>
              </p>
              <ul className="mt-7 grid gap-3">
                {[
                  "Bhavika personally takes every call and reviews your answers beforehand.",
                  "Meal plans built around the food you enjoy, with vegetarian, Jain, egg-based and non-vegetarian options.",
                  "Follow your agreed plan and still miss your 12-week target? Coaching continues at no additional cost, subject to the programme conditions.",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-white/85"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-green text-ink"><Check className="h-3.5 w-3.5" aria-hidden /></span>{t}</li>
                ))}
              </ul>
              <p className="mt-7 text-sm font-semibold text-white/75">Bhavika also coaches women with</p>
              <ul aria-label="Conditions Bhavika coaches" className="mt-2 flex flex-wrap gap-2">
                {landing.conditions.map((c) => (
                  <li key={c} className="rounded-full border border-green/60 px-4 py-1.5 text-sm font-semibold text-green">{c}</li>
                ))}
              </ul>
              {site.whatsapp && (
                <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi Bhavika, I have a question before I book my call.")}`} target="_blank" rel="noopener" className="mt-7 inline-flex min-h-[44px] items-center gap-2 font-semibold text-green underline-offset-4 hover:underline">
                  <MessageCircle className="h-5 w-5" aria-hidden /> Questions first? WhatsApp Bhavika's team
                </a>
              )}
            </div>
          </div>
        </section>

        <section aria-labelledby="why-title" className="bg-paper py-16 text-ink sm:py-24">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
            <h2 id="why-title" className="t-display text-[clamp(1.9rem,5vw,3.6rem)] max-w-[18ch]">Free plans are everywhere. Making one fit your life isn't.</h2>
            <div className="mt-10 grid gap-3 md:grid-cols-3 md:gap-4">
              {reasons.map(([t, b]) => (
                <div key={t} className="rounded-[20px] bg-white p-6 sm:p-8">
                  <h3 className="t-display t-h3">{t}</h3>
                  <p className="mt-2 text-ink/75">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Meet Bhavika: personal, with the credentials that aren't already beside the hero button */}
        <section aria-labelledby="meet-title" className="bg-black py-16 sm:py-24">
          <div className={`mx-auto grid max-w-[1320px] gap-10 px-4 sm:px-8 lg:items-center lg:gap-20 ${aboutPhoto ? "lg:grid-cols-[5fr_6fr]" : ""}`}>
            {aboutPhoto && (
              <div className="relative aspect-[4/5] max-h-[560px] overflow-hidden rounded-[24px] bg-carbon">
                <Image src={aboutPhoto} alt="Bhavika Agarwal" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
            )}
            <div className="max-w-[640px]">
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-green">Meet your coach</p>
              <h2 id="meet-title" className="t-display mt-3 text-[clamp(1.9rem,5vw,3.6rem)]">Bhavika Agarwal</h2>
              <p className="mt-5 text-lg text-white/80">
                Bhavika competed in badminton at the national level, where training and food were her job. Today she coaches women whose job is something else entirely, and builds plans that fit around it.
              </p>
              <p className="mt-4 text-white/75">She keeps it practical: no unnecessary supplements, the foods you enjoy stay, and she explains the why behind every change so you can keep going on your own.</p>
              <ul className="mt-7 grid gap-2.5">
                {credentials.map((c) => (
                  <li key={c} className="flex items-start gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-green" aria-hidden />{c}</li>
                ))}
                <li className="flex items-start gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-green" aria-hidden />
                  <span>114K followers on Instagram, <a href={site.instagram} target="_blank" rel="noopener" className="text-green underline underline-offset-4">@fitwithbhavika</a></span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="coaching-title" className="border-t border-white/10 bg-black py-16 sm:py-24">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
            <h2 id="coaching-title" className="t-display text-[clamp(1.9rem,5vw,3.6rem)] max-w-[16ch]">What coaching includes, if you join</h2>
            <ul className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {coaching.map(({ icon: Icon, title, body }) => (
                <li key={title} className="grid grid-cols-[44px_1fr] items-start gap-4 border-t border-white/12 py-5">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-green"><Icon className="h-5 w-5" aria-hidden /></span>
                  <div><h3 className="font-bold">{title}</h3><p className="text-white/70">{body}</p></div>
                </li>
              ))}
            </ul>
            <Link href="#apply" className="btn btn-green mt-8 w-full sm:w-auto">{CTA} <ArrowRight className="arrow h-4 w-4" aria-hidden /></Link>
          </div>
        </section>

        {/* Client stories: renders nothing until lib/stories.ts has real ones */}
        <Stories />
        <div data-cta-zone><Guarantee cta={CTA} /></div>
        <Faq items={lpFaqs} title="Before you book." />

        <section aria-labelledby="final-title" data-cta-zone className="bg-carbon py-16 text-center sm:py-24">
          <div className="mx-auto max-w-[760px] px-4 sm:px-8">
            <h2 id="final-title" className="t-display text-[clamp(1.9rem,5vw,3.6rem)]">You don't have to figure it out alone.</h2>
            <p className="mx-auto mt-4 max-w-[44ch] text-lg text-white/75">Book a 30-minute discovery call with Bhavika for ₹99.</p>
            <Link href="#apply" className="btn btn-green mt-7 w-full sm:w-auto">{CTA} <ArrowRight className="arrow h-4 w-4" aria-hidden /></Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black pb-32 pt-10 text-sm text-white/70 md:pb-10">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-4 sm:px-8">
          <p>© {new Date().getFullYear()} PeakX · <a href="/privacy" className="underline-offset-4 hover:underline">Privacy policy</a> · <a href={site.instagram} target="_blank" rel="noopener" className="underline-offset-4 hover:underline">@fitwithbhavika</a></p>
          <p className="max-w-[70ch] text-xs">Coaching is not medical advice. Results vary between individuals and depend on following the plan. This site is not part of the Facebook or Instagram websites or Meta Platforms, Inc.</p>
        </div>
      </footer>
      <MobileCta label={CTA} />
    </div>
  );
}
