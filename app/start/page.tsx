import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarCheck, Check, ClipboardList, Dumbbell, HeartHandshake, LayoutDashboard, LineChart, ListChecks, MessageCircle, Plus, Repeat, Sparkles, UserCheck, UtensilsCrossed, Video } from "lucide-react";
import Image from "next/image";
import Logo from "@/components/site/logo";
import LpVideo from "@/components/site/lp-video";
import IntroVideo from "@/components/site/intro-video";
import ApplyForm from "@/components/site/apply-form";
import Stories from "@/components/site/stories";
import MobileCta from "@/components/site/mobile-cta";
import { Faq, Guarantee } from "@/components/site/sections";
import { landing, site } from "@/lib/config";

/* Landing page for Meta ads (peakx.in/start). One job: get qualified women to apply and book the
   ₹99 discovery call. No site navigation, the form high on the page, and the ads' promise in the hero. */

export const metadata: Metadata = {
  title: "Get Fit Without Giving Up Your Favourite Foods | Coaching with Bhavika",
  description: "Personal 1-on-1 coaching with Bhavika Agarwal, who has coached 500+ women. Apply in 3 minutes and book a 30-minute discovery call for ₹99.",
  alternates: { canonical: "/start" },
  openGraph: { url: "/start", title: "Get Fit Without Giving Up Your Favourite Foods · PeakX" },
};

const CTA = "Book Your ₹99 Discovery Call";

/* ── Phone version (below 1024 px): its own shorter copy, the booking form first ── */
const M_CTA = "Book Now";
const mTrust = [
  { icon: UserCheck, label: "Expert-Led Guidance" },
  { icon: ClipboardList, label: "Personalised Fitness Plans" },
  { icon: LineChart, label: "Track Your Progress" },
];
const mWhy = [
  { icon: Sparkles, label: "Personalised Approach" },
  { icon: UserCheck, label: "Expert Guidance" },
  { icon: LineChart, label: "Progress Tracking" },
  { icon: ListChecks, label: "Structured Fitness Plans" },
];
// Real PeakX Dashboard screens with the app's sample account (shown as "Priya"), labelled on the page
const mShots = [
  { src: "/media/dashboard/week.webp", alt: "PeakX Dashboard home: calories left today, protein, carbs and fat" },
  { src: "/media/dashboard/insights.webp", alt: "PeakX Dashboard insights: average calories, training volume, heart rate and sleep" },
  { src: "/media/dashboard/meals.webp", alt: "PeakX Dashboard weekly plan: the day's workout and meals against the calorie target" },
];
const mBonuses = [
  { icon: BookOpen, title: "Bhavika's Fat-Loss Guide", body: "A guide to help you get started." },
  { icon: LayoutDashboard, title: "1 Month of Free PeakX Dashboard Access", body: "Track your fitness journey at no extra cost." },
];
const mSteps = [
  { title: "Book Your Call", body: "Choose a time that suits you and pay ₹99 on Topmate." },
  { title: "Talk to Bhavika", body: "Spend 30 minutes on your goals, food and routine." },
  { title: "Choose Your Programme", body: "If coaching suits you, she explains the options and prices. Your plan is made once you join." },
];
const mProof = [["500+", "women coached"], ["880+", "bookings on Topmate"], ["ISSA", "certified coach"]];
const mH2 = "t-display text-[1.6rem] leading-tight";

function MobileStart() {
  return (
    <div className="lg:hidden">
      {/* 1. Hero with the booking form straight away: no image before it */}
      <section id="book" data-cta-zone aria-labelledby="m-title" className="scroll-mt-2 bg-black px-4 pb-8 pt-[84px] sm:px-8">
        <div className="mx-auto max-w-[560px]">
          <div className="flex items-center gap-3">
            <Image src="/media/bhavika/face.webp" alt="Bhavika Agarwal" width={48} height={48} priority unoptimized className="h-12 w-12 rounded-full border-2 border-green object-cover" />
            <p className="text-sm leading-snug text-white/75">1-on-1 coaching with<br /><span className="text-base font-bold text-white">Bhavika Agarwal</span></p>
          </div>
          <h1 id="m-title" className="t-display mt-3 text-[1.75rem] leading-[1.08]">Get Fit Without Giving Up Your Favourite Foods.</h1>
          <ul aria-label="Why women trust Bhavika" className="mt-4 grid grid-cols-3 gap-2">
            {mProof.map(([n, l]) => <li key={l} className="text-[0.8125rem] leading-tight text-white/75"><span className="block text-lg font-bold text-green">{n}</span>{l}</li>)}
          </ul>
          <p className="mt-3 border-t border-white/15 pt-3 text-sm text-white/75">Akshara, a dentist, lost 5 kg of fat in 90 days. <span className="text-white/60">Results vary.</span></p>
          <div className="mt-4"><ApplyForm short id="start-apply-m" heading={CTA} intro="30 minutes on video with Bhavika, plus her fat-loss guide and a month of the PeakX Dashboard, free." /></div>
        </div>
      </section>

      {/* The 5-minute landscape video, after the form so it never delays booking. Set it in lib/config.ts */}
      <section aria-labelledby="m-video" className="bg-black px-4 pb-8 sm:px-8">
        <div className="mx-auto max-w-[560px]">
          <h2 id="m-video" className="t-display mb-3 text-[1.35rem] leading-tight">{landing.introVideo.title}</h2>
          <IntroVideo {...landing.introVideo} />
        </div>
      </section>

      {/* 2. Trust indicators */}
      <section aria-label="Why PeakX" className="border-y border-white/10 bg-carbon px-4 py-5 sm:px-8">
        <ul className="mx-auto grid max-w-[560px] grid-cols-3 gap-2 text-center">
          {mTrust.map(({ icon: Icon, label }) => (
            <li key={label} className="grid justify-items-center gap-2 text-[0.8125rem] font-semibold leading-snug">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-green text-ink"><Icon className="h-4 w-4" aria-hidden /></span>{label}
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Testimonials, swipeable */}
      <Stories id="stories-m" small title="Real People. Real Progress." intro="See how others are transforming their fitness journeys." note="Results vary from person to person and depend on following the plan and completing regular check-ins." />

      {/* Who the call is with */}
      <section aria-labelledby="m-coach" className="bg-carbon px-4 py-8 sm:px-8">
        <div className="mx-auto max-w-[560px]">
          <h2 id="m-coach" className={mH2}>Meet Your Coach, Bhavika</h2>
          <ul className="mt-4 grid gap-2.5">
            {aboutBhavika.map((t) => <li key={t} className="flex items-center gap-3"><Check className="h-5 w-5 shrink-0 text-green" aria-hidden />{t}</li>)}
          </ul>
          <p className="mt-5 text-sm font-semibold text-white/75">She also coaches women with:</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {landing.conditions.map((c) => <li key={c} className="rounded-full bg-green px-3.5 py-1.5 text-sm font-bold text-ink">{c}</li>)}
          </ul>
        </div>
      </section>

      {/* 4. Why PeakX */}
      <section aria-labelledby="m-why" className="bg-paper px-4 py-8 text-ink sm:px-8">
        <div className="mx-auto max-w-[560px]">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink/70">Why PeakX?</p>
          <h2 id="m-why" className={`${mH2} mt-2`}>Fitness That Fits Your Life.</h2>
          <p className="mt-2 text-ink/75">No one-size-fits-all plans. Get guidance designed around your goals, lifestyle and progress.</p>
          <ul className="mt-5 grid grid-cols-2 gap-2">
            {mWhy.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5 rounded-2xl bg-white p-3.5 text-[0.9375rem] font-semibold leading-snug"><Icon className="h-5 w-5 shrink-0 text-green-deep" aria-hidden />{label}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. PeakX Dashboard, real screens with sample data */}
      <section aria-labelledby="m-dash" className="overflow-hidden bg-black py-8">
        <div className="mx-auto max-w-[560px] px-4 sm:px-8">
          <h2 id="m-dash" className={mH2}>Your Fitness Journey, All in One Place.</h2>
          <p className="mt-2 text-white/70">Track your workouts, monitor progress and stay on top of your fitness goals with the PeakX Dashboard.</p>
          <ul className="-mx-4 mt-5 grid snap-x snap-mandatory auto-cols-[62%] grid-flow-col gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8">
            {mShots.map((d) => (
              <li key={d.src} className="snap-start overflow-hidden rounded-[22px] border border-white/10">
                <Image src={d.src} alt={d.alt} width={540} height={1080} sizes="62vw" className="h-auto w-full" />
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-white/60">Screens from the PeakX Dashboard, shown with sample data.</p>
        </div>
      </section>

      {/* 6. Free bonuses */}
      <section aria-labelledby="m-bonus" className="bg-carbon px-4 py-8 sm:px-8">
        <div className="mx-auto max-w-[560px]">
          <h2 id="m-bonus" className={mH2}>A Little Extra. On Us.</h2>
          <p className="mt-2 text-white/70">Get more value with these complimentary benefits:</p>
          <ul className="mt-5 grid gap-3">
            {mBonuses.map(({ icon: Icon, title, body }) => (
              <li key={title} className="grid grid-cols-[40px_1fr] items-start gap-3 rounded-2xl border border-green/40 bg-[linear-gradient(160deg,#0d140d,#050805)] p-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-green text-ink"><Icon className="h-5 w-5" aria-hidden /></span>
                <div>
                  <h3 className="font-bold">{title} <span className="ml-1 rounded-full bg-green/15 px-2 py-0.5 align-middle text-[0.6875rem] font-bold tracking-[0.12em] text-green">FREE</span></h3>
                  <p className="mt-1 text-white/70">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. How it works */}
      <section aria-labelledby="m-how" className="bg-black px-4 py-8 sm:px-8">
        <div className="mx-auto max-w-[560px]">
          <h2 id="m-how" className={mH2}>Getting Started Is Easy.</h2>
          <ol className="mt-5 grid gap-3">
            {mSteps.map(({ title, body }, i) => (
              <li key={title} className="grid grid-cols-[44px_1fr] items-center gap-3 rounded-2xl bg-carbon-2 p-4">
                <span className="t-display text-2xl text-green">0{i + 1}</span>
                <div><h3 className="font-bold">{title}</h3><p className="text-white/70">{body}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The guarantee, same terms as on desktop */}
      <section aria-labelledby="m-guar" className="bg-green px-4 py-8 text-ink sm:px-8">
        <div className="mx-auto max-w-[560px]">
          <h2 id="m-guar" className={mH2}>{guaranteeCopy.title}</h2>
          <p className="mt-3 font-medium">{guaranteeCopy.body[0]}</p>
          <p className="mt-4 font-bold">{guaranteeCopy.lead}</p>
          <ul className="mt-2 grid gap-2">
            {guaranteeCopy.conditions.map((t) => <li key={t} className="flex items-center gap-2.5 font-semibold"><Check className="h-5 w-5 shrink-0" aria-hidden />{t}</li>)}
          </ul>
        </div>
      </section>

      {/* 8. FAQs */}
      <section aria-labelledby="m-faq" className="border-t border-white/10 bg-black px-4 py-8 sm:px-8">
        <div className="mx-auto max-w-[560px]">
          <h2 id="m-faq" className={mH2}>Frequently Asked Questions</h2>
          <div className="mt-3">
            {lpFaqs.map((f) => (
              <details key={f.q} className="group border-b border-white/15">
                <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}<Plus className="h-5 w-5 shrink-0 text-green transition-transform group-open:rotate-45" aria-hidden />
                </summary>
                <p className="whitespace-pre-line pb-4 text-white/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final CTA */}
      <section aria-labelledby="m-final" data-cta-zone className="bg-carbon px-4 py-10 text-center sm:px-8">
        <div className="mx-auto max-w-[560px]">
          <h2 id="m-final" className={mH2}>Ready to Take the First Step?</h2>
          <p className="mt-2 text-white/75">Your fitness goals deserve a plan.<br />Book your session with PeakX today.</p>
          <p className="mt-1 font-semibold text-green">Let's get started.</p>
          <Link href="#book" className="btn btn-green mt-5 w-full">{M_CTA} <ArrowRight className="arrow h-4 w-4" aria-hidden /></Link>
        </div>
      </section>
    </div>
  );
}

const steps = [
  { icon: ClipboardList, title: "Apply", body: "Tell us a little about yourself, your fitness goals and your daily routine. It takes just 3 minutes." },
  { icon: CalendarCheck, title: "Book Your Discovery Call", body: "Have a 30-minute, one-on-one conversation with Bhavika for just ₹99. Discuss your goals, challenges and what you want to achieve." },
  { icon: Dumbbell, title: "Choose Your Programme", body: "If coaching is the right fit, Bhavika will walk you through the available programmes. Once you join, your personalised diet and workout plans will be created around your needs." },
];

const whyBhavika = [
  { icon: UserCheck, title: "Personal Attention", body: "Bhavika personally takes every discovery call and reviews your answers beforehand." },
  { icon: UtensilsCrossed, title: "Food That Fits Your Lifestyle", body: "Whether you prefer vegetarian, Jain, egg-based or non-vegetarian meals, your plan is built around your food preferences." },
  { icon: HeartHandshake, title: "A Commitment to Your Results", body: "If you follow the agreed plan and complete your weekly check-ins but don't reach your target, your coaching continues at no extra cost." },
];

const aboutBhavika = ["Former National-Level Badminton Player", "ISSA-Certified Coach", "NASM / AFAA Nutrition", "114K Instagram Followers"];

const whyPeakx = [
  ["Keep Eating Your Favourite Foods", "Love chole bhature, pizza nights or Sunday biryani? You don't have to give them up. Learn how to manage portions and balance your meals without following a list of food restrictions."],
  ["A Plan That Fits Your Routine", "Whether you work out at home or in a gym, your workouts take just 30–45 minutes. Your plan is designed around your schedule, food preferences and travel."],
  ["Personal Coaching Every Week", "Get weekly check-ins and WhatsApp support from your coach. Even when you have a difficult week, you'll have the guidance to get back on track."],
] as const;

const included = [
  { icon: Dumbbell, title: "Personalised Workout Plan", body: "Work out at home or in the gym with a plan designed for your fitness level and goals." },
  { icon: UtensilsCrossed, title: "Personalised Diet Plan", body: "Get a diet plan based on your food preferences, including vegetarian, non-vegetarian, egg, Jain and vegan options." },
  { icon: Repeat, title: "Eating Out Guide", body: "Know what to eat and how to balance your meals at restaurants, weddings, canteens and while travelling." },
  { icon: CalendarCheck, title: "Weekly Check-ins", body: "Review your progress every week and get your plan adjusted as needed." },
  { icon: Video, title: "Workout Form Reviews", body: "Share videos of your exercises and get feedback to improve your form." },
  { icon: MessageCircle, title: "WhatsApp Support", body: "Have questions? Get in touch with your coach on WhatsApp whenever you need help." },
];

const guaranteeCopy = {
  title: "Follow the Plan. If You Miss Your Target, Get Free Coaching Until You Reach It.",
  body: [
    "When you join, you and Bhavika will agree on a realistic 12-week fitness target.",
    "If you follow the agreed plan but don't reach your target, Bhavika will continue coaching you at no extra cost until you get there.",
  ],
  lead: "To qualify:",
  conditions: ["Complete every weekly check-in.", "Follow your workout and diet plan.", "Share your workout videos for form reviews."],
};

const lpFaqs = [
  { q: "What happens during the ₹99 discovery call?", a: "It's a 30-minute, one-on-one conversation with Bhavika, not a coaching session.\n\nBhavika will review your application beforehand and ask about your fitness goals, daily routine, food habits and challenges.\n\nShe'll help you understand whether coaching is right for you. If it is, she'll explain the available programmes and their prices.\n\nYour personalised diet and workout plans are created only after you join." },
  { q: "How much does coaching cost?", a: "Coaching is available in 12, 24 and 48-week programmes.\n\nThe cost depends on the programme you choose. Longer programmes have a lower monthly cost.\n\nBhavika will explain the available options and pricing during your discovery call." },
  { q: "Why is the call ₹99 instead of free?", a: "The ₹99 fee helps ensure that discovery calls are booked by women who are serious about getting started. It also allows Bhavika to give each call her full attention.\n\nYou also receive Bhavika's Fat-Loss Guide and one month of PeakX Dashboard access for free, even if you decide not to join the coaching programme." },
  // The application has no notes field, so conditions and equipment come up on the call
  { q: "I have PCOS, thyroid issues or recently had a baby. Can I still join?", a: "Yes! Bhavika works with women who have PCOS, thyroid conditions or are recovering after pregnancy.\n\nYour plan will be designed around your needs. Mention your condition on your discovery call. Bhavika may also recommend checking with your doctor before starting." },
  { q: "Will I have to give up rice, sweets or my favourite foods?", a: "Not at all!\n\nYour diet plan is designed around the foods you already enjoy. You'll learn how to manage portions and balance your meals without completely giving up your favourites." },
  { q: "Do I need a gym membership?", a: "No. You can work out at home with a pair of dumbbells or at a gym.\n\nJust let Bhavika know what equipment you have access to on your discovery call." },
  // From the reschedule policy on Bhavika's Topmate page. Keep the two the same.
  { q: "Can I reschedule or get a refund?", a: "You can reschedule up to 4 hours before your call. If you miss the call without rescheduling, it can't be moved or refunded." },
  { q: "I live in the US. Can I join the programme?", a: "Yes! Many of Bhavika's clients are based in the US.\n\nCheck-ins happen over WhatsApp and email, and calls are scheduled at a time that works for you. Different time zones won't be a problem." },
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
        <MobileStart />
        {/* ── Desktop version (1024 px and up) ── */}
        <div className="hidden lg:block">
        {/* 1. Hero */}
        <section aria-labelledby="lp-title" className="relative isolate bg-black lg:pb-24 lg:pt-28">
          <div className="mx-auto grid max-w-[1320px] lg:grid-cols-[1fr_420px] lg:items-center lg:gap-20 lg:px-8">
            <div className="relative lg:order-2">
              {landing.video ? (
                <LpVideo src={landing.video} poster={landing.photo} className="h-[40svh] min-h-[240px] [@media(max-height:620px)]:h-[30svh] [@media(max-height:620px)]:min-h-[170px] lg:aspect-[9/16] lg:h-auto lg:min-h-0 lg:rounded-[28px]" />
              ) : (
                <div className="relative h-[40svh] min-h-[240px] [@media(max-height:620px)]:h-[30svh] [@media(max-height:620px)]:min-h-[170px] overflow-hidden bg-carbon lg:aspect-[9/16] lg:h-auto lg:min-h-0 lg:rounded-[28px]">
                  {/* Only screens 1024 px and up fetch the photo; phones get a 1-pixel placeholder */}
                  <picture>
                    <source media="(min-width: 1024px)" srcSet={landing.photo} />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="Bhavika Agarwal, PeakX coach" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[50%_12%]" />
                  </picture>
                </div>
              )}
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-[linear-gradient(0deg,#000,rgb(0_0_0/0))] lg:hidden" />
            </div>
            <div className="relative z-10 -mt-16 px-4 pb-12 sm:px-8 lg:order-1 lg:mt-0 lg:px-0 lg:pb-0">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-green sm:text-sm">Personal 1-on-1 Coaching with Bhavika Agarwal</p>
              <h1 id="lp-title" className="t-display mt-3 max-w-[13ch] text-[clamp(2rem,6vw,4.6rem)] sm:mt-4">Get Fit Without Giving Up Your Favourite Foods.</h1>
              <p className="mt-3 max-w-[46ch] text-white/75 sm:mt-5 sm:text-lg">
                Get a workout and diet plan that fits your lifestyle, routine and food preferences. Join 500+ women who have worked with Bhavika.
              </p>
              <p className="mt-2 max-w-[46ch] text-sm font-semibold text-white/80 sm:text-base">No crash diets. No endless hours in the gym. Just a plan that works for you.</p>
              <Link href="#apply" className="btn btn-green mt-5 w-full sm:mt-7 sm:w-auto">{CTA} <ArrowRight className="arrow h-4 w-4" aria-hidden /></Link>
              <ul aria-label="Why women trust Bhavika" className="mt-5 flex flex-wrap gap-2">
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

        {/* The same landscape video as on phones */}
        <section aria-labelledby="video-title" className="bg-black pb-20">
          <div className="mx-auto max-w-[1000px] px-8">
            <h2 id="video-title" className="t-display t-h2 mb-8 text-center">{landing.introVideo.title}</h2>
            <IntroVideo {...landing.introVideo} />
          </div>
        </section>

        {/* 2. How it works */}
        <section aria-labelledby="how-title" className="border-y border-white/10 bg-carbon py-14 sm:py-20">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
            <h2 id="how-title" className="t-display t-h2">Getting Started Is Simple</h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {steps.map(({ icon: Icon, title, body }, i) => (
                <li key={title} className="grid grid-cols-[48px_1fr] gap-4 rounded-[22px] bg-carbon-2 p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-green text-ink"><Icon className="h-5 w-5" aria-hidden /></span>
                  <div>
                    <p className="text-sm font-semibold text-green">Step {i + 1}</p>
                    <h3 className="t-display t-h3 mt-1">{title}</h3>
                    <p className="mt-2 text-white/65">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3. Application form, with 4. what the ₹99 includes beside it (below it on phones) */}
        <section id="apply" aria-labelledby="apply-title" className="scroll-mt-4 bg-black py-16 sm:py-24">
          <div className="mx-auto grid max-w-[1320px] gap-x-20 gap-y-8 px-4 sm:px-8 lg:grid-cols-[1fr_520px] lg:grid-rows-[auto_1fr]">
            <div className="lg:pt-6">
              <h2 id="apply-title" className="t-display t-h2 max-w-[14ch]">Let's Get to Know You</h2>
              <p className="mt-5 max-w-[46ch] text-lg text-white/70">Answer a few quick questions so Bhavika can understand your fitness goals before your discovery call.</p>
            </div>
            <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <ApplyForm short id="start-apply" heading={CTA} />
            </div>
            <div aria-labelledby="offer-title" role="region" className="self-start rounded-[28px] border border-green/40 bg-[linear-gradient(160deg,#0d140d,#050805)] p-6 sm:p-8">
              <h2 id="offer-title" className="t-display text-[clamp(1.5rem,4.6vw,2.2rem)]">Your ₹99 Discovery Call Includes</h2>
              <ul className="mt-6 grid gap-5">
                {landing.offerItems.map(({ tag, title, body }) => (
                  <li key={title} className="grid grid-cols-[4.5rem_1fr] items-start gap-4">
                    <span className="mt-0.5 rounded-full bg-green/15 py-1 text-center text-xs font-bold tracking-[0.12em] text-green">{tag}</span>
                    <div>
                      <h3 className="text-lg font-bold">{title}</h3>
                      <p className="mt-1 text-white/70">{body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/10 pt-5"><span className="font-bold text-green">And the best part?</span> You get all three, even if you decide not to join the coaching programme.</p>
            </div>
          </div>
        </section>

        {/* 5. Why choose Bhavika */}
        <section aria-labelledby="why-b-title" className="border-t border-white/10 bg-carbon py-14 sm:py-20">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-green">Why Choose Bhavika?</p>
            <h2 id="why-b-title" className="t-display t-h2 mt-3 max-w-[16ch]">Coaching That Puts You First</h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {whyBhavika.map(({ icon: Icon, title, body }) => (
                <li key={title} className="rounded-[22px] bg-carbon-2 p-6">
                  <Icon className="h-6 w-6 text-green" aria-hidden />
                  <h3 className="t-display t-h3 mt-4">{title}</h3>
                  <p className="mt-2 text-white/65">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. Coaching expertise and about Bhavika */}
        <section aria-labelledby="exp-title" className="bg-black py-14 sm:py-20">
          <div className="mx-auto grid max-w-[1320px] gap-10 px-4 sm:px-8 lg:grid-cols-[1fr_420px] lg:items-center lg:gap-20">
            <div>
              <h2 id="exp-title" className="t-display t-h2 max-w-[16ch]">Coaching That Understands Your Needs</h2>
              <p className="mt-5 max-w-[46ch] text-lg text-white/70">Your fitness journey is unique. Get guidance designed around your individual needs and lifestyle.</p>
              <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.12em] text-white/70">Areas of Coaching</h3>
              <ul aria-label="Areas of coaching" className="mt-3 flex flex-wrap gap-2">
                {landing.conditions.map((c) => <li key={c} className="rounded-full bg-green px-4 py-1.5 text-sm font-bold text-ink">{c}</li>)}
              </ul>
              <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.12em] text-white/70">About Bhavika</h3>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {aboutBhavika.map((t) => (
                  <li key={t} className="flex items-start gap-3"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-green text-ink"><Check className="h-3.5 w-3.5" aria-hidden /></span>{t}</li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-carbon">
              <Image src={landing.aboutPhoto} alt="Bhavika Agarwal at work" fill sizes="(min-width: 1024px) 420px, 100vw" className="object-cover" />
            </div>
          </div>
        </section>

        {/* 7. Why PeakX */}
        <section aria-labelledby="why-title" className="bg-paper py-14 text-ink sm:py-20">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-ink/70">Why PeakX?</p>
            <h2 id="why-title" className="t-display t-h2 mt-3 max-w-[20ch]">Free Plans Are Everywhere. The Right Plan for Your Life Is What Matters.</h2>
            <div className="mt-8 grid gap-3 md:grid-cols-3">
              {whyPeakx.map(([t, b]) => (
                <div key={t} className="rounded-[20px] bg-white p-6">
                  <h3 className="t-display t-h3">{t}</h3>
                  <p className="mt-2 text-ink/75">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. What the coaching programme includes */}
        <section aria-labelledby="inc-title" className="bg-black pb-10 pt-14 sm:pb-12 sm:pt-20">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-green">What Your Coaching Programme Includes</p>
            <h2 id="inc-title" className="t-display t-h2 mt-3 max-w-[16ch]">Everything You Need to Stay on Track</h2>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {included.map(({ icon: Icon, title, body }) => (
                <li key={title} className="rounded-2xl border border-white/12 p-5">
                  <p className="flex items-center gap-3 font-bold"><Icon className="h-5 w-5 shrink-0 text-green" aria-hidden />{title}</p>
                  <p className="mt-2 text-white/65">{body}</p>
                </li>
              ))}
            </ul>
            <Link href="#apply" className="btn btn-green mt-8 w-full sm:w-auto">{CTA} <ArrowRight className="arrow h-4 w-4" aria-hidden /></Link>
          </div>
        </section>

        {/* 9. Testimonials */}
        <Stories
          compact
          title="Real Women. Real Journeys. Real Progress."
          intro="Hear from women who completed the 12-week coaching programme and shared their experiences with permission."
          note="Results vary from person to person and depend on following the plan and completing regular check-ins."
        />

        {/* 10. Guarantee */}
        <div data-cta-zone><Guarantee cta="Start My Application" copy={guaranteeCopy} /></div>

        {/* 11. FAQ */}
        <Faq items={lpFaqs} title="Before You Book" />

        {/* 12. Final CTA */}
        <section aria-labelledby="final-title" data-cta-zone className="bg-carbon py-14 text-center sm:py-20">
          <div className="mx-auto max-w-[760px] px-4 sm:px-8">
            <h2 id="final-title" className="t-display t-h2">You Don't Have to Figure Out Fitness on Your Own.</h2>
            <p className="mx-auto mt-5 max-w-[46ch] text-lg text-white/70">Take the first step towards your fitness goals. Apply in just 3 minutes and speak with Bhavika one-on-one for ₹99.</p>
            <Link href="#apply" className="btn btn-green mt-8">{CTA} <ArrowRight className="arrow h-4 w-4" aria-hidden /></Link>
          </div>
        </section>
        </div>
      </main>

      {/* 13. Footer. Add the Terms & Conditions link here once that page exists. */}
      <footer className="border-t border-white/10 bg-black pb-28 pt-10 text-sm text-white/65 md:pb-10">
        <div className="mx-auto grid max-w-[1320px] gap-4 px-4 sm:px-8">
          <Logo className="h-7" />
          <p>© {new Date().getFullYear()} PeakX. All rights reserved.</p>
          <p><a href="/privacy" className="underline-offset-4 hover:underline">Privacy Policy</a> · Instagram: <a href={site.instagram} target="_blank" rel="noopener" className="underline-offset-4 hover:underline">@fitwithbhavika</a></p>
          <p className="max-w-[80ch] text-xs">Coaching is not a substitute for medical advice. Results vary from person to person and depend on following the programme. This website is not affiliated with Facebook, Instagram or Meta Platforms, Inc.</p>
        </div>
      </footer>
      <MobileCta label={M_CTA} href="#book" until="lg" />
    </div>
  );
}
