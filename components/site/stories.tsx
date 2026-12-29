"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, ImageIcon, Quote, Video } from "lucide-react";
import Reel from "./reel";
import { stories, type Story } from "@/lib/stories";

function Card({ s }: { s: Exclude<Story, { type: "video" }> }) {
  if (s.type === "client") {
    return (
      <li className="flex snap-start flex-col overflow-hidden rounded-[22px] border border-white/15 bg-carbon">
        {"photo" in s ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={s.photo} alt={s.alt} width={640} height={640} loading="lazy" decoding="async" className="aspect-square h-auto w-full object-cover" />
        ) : (
          <div className="flex aspect-square flex-col justify-center gap-4 p-6">
            <Quote className="h-7 w-7 fill-green text-green" aria-hidden />
            <blockquote className="text-xl font-medium leading-snug">{s.quote}</blockquote>
          </div>
        )}
        <p className="flex items-center justify-between gap-2 whitespace-nowrap border-t border-white/15 px-4 py-3.5 text-[0.9375rem] max-[359px]:px-3 max-[359px]:text-[0.8125rem]">
          <span className="font-bold">{s.name}</span><span className="font-semibold text-green">{s.result}</span>
        </p>
      </li>
    );
  }

  if (s.type === "placeholder") {
    const Icon = s.kind === "video" ? Video : s.kind === "photo" ? ImageIcon : Quote;
    const label = s.kind === "video" ? "Client video" : s.kind === "photo" ? "Progress photo" : "Client words";
    return (
      <li className="relative flex aspect-[9/16] snap-start flex-col items-center justify-center overflow-hidden rounded-[22px] border border-dashed border-green/40 bg-carbon text-center">
        <div aria-hidden className="absolute -right-6 -top-10 h-[130%] w-px -rotate-[38deg] bg-green/30" />
        <Icon className="h-9 w-9 text-green" aria-hidden />
        <p className="t-display mt-4 text-lg">{label}</p>
        <p className="mt-1 text-sm text-white/70">Slot ready for a client story</p>
      </li>
    );
  }

  const meta = (
    <div className="relative">
      {s.result && <p className="t-display text-3xl text-green">{s.result}</p>}
      <p className="mt-1 font-bold">{s.name}</p>
      {s.meta && <p className="text-sm text-white/60">{s.meta}</p>}
    </div>
  );

  if (s.type === "quote") {
    return (
      <li className="flex aspect-[9/16] snap-start flex-col justify-between rounded-[22px] bg-carbon-2 p-7">
        <Quote className="h-8 w-8 text-green" aria-hidden />
        <blockquote className="text-xl leading-snug">{s.quote}</blockquote>
        {meta}
      </li>
    );
  }

  return (
    <li className="relative flex aspect-[9/16] snap-start flex-col justify-end overflow-hidden rounded-[22px] bg-carbon p-6">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={s.src} alt={`${s.name}, PeakX client`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(0deg,rgb(0_0_0/.9),rgb(0_0_0/0)_55%)]" />
      {meta}
    </li>
  );
}

export default function Stories({
  compact = false,
  title = "Women who did the work.",
  intro = "Progress and messages from Bhavika's clients, as shared on her Instagram.",
  note = "Results vary between people and depend on following the plan and completing check-ins.",
  id = "stories",
  small = false,
}: { compact?: boolean; title?: string; intro?: string; note?: string; id?: string; small?: boolean }) {
  const rail = useRef<HTMLUListElement>(null);
  // Hidden until there's at least one real story: empty "slot ready" cards look unfinished.
  // Placeholders still mark where stories go in lib/stories.ts.
  const reels = stories.filter((s) => s.type === "video");
  const real = stories.filter((s) => s.type !== "placeholder" && s.type !== "video");
  if (!real.length && !reels.length) return null;
  const step = (d: number) => rail.current?.scrollBy({ left: d * ((rail.current.firstElementChild as HTMLElement)?.offsetWidth + 16), behavior: "smooth" });
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`overflow-hidden bg-black ${small ? "py-8" : compact ? "pb-14 pt-6 sm:pb-20 sm:pt-10" : "py-24 sm:py-36"}`}>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className={`flex flex-wrap items-end justify-between ${small ? "mb-5 gap-4" : "mb-12 gap-8"}`}>
          <div>
            <h2 id={`${id}-title`} className={small ? "t-display text-[1.6rem] leading-tight" : "t-display t-h2 max-w-[13ch]"}>{title}</h2>
            {intro && <p className={small ? "mt-2 text-white/70" : "mt-5 text-lg text-white/70"}>{intro}</p>}
          </div>
        </div>
        {/* Case-study videos first: swipe on phones, three across on desktop */}
        {reels.length > 0 && (
          <ul aria-label="Client case studies" className={`-mx-4 grid snap-x snap-mandatory scroll-px-4 auto-cols-[min(66vw,280px)] grid-flow-col gap-4 overflow-x-auto px-4 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid-flow-row lg:grid-cols-3 lg:overflow-visible lg:px-0 ${small ? "mb-4" : "mb-4 lg:mb-6"}`}>
            {reels.map((s) => <Reel key={s.src} s={s} />)}
          </ul>
        )}
        <div className={small ? "hidden" : "mb-4 flex justify-end gap-2"}>
          <button type="button" onClick={() => step(-1)} aria-label="Previous stories" className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-white/20 hover:border-white"><ChevronLeft className="h-5 w-5" /></button>
          <button type="button" onClick={() => step(1)} aria-label="Next stories" className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-white/20 hover:border-white"><ChevronRight className="h-5 w-5" /></button>
        </div>
        <ul ref={rail} className="-mx-4 grid snap-x snap-mandatory scroll-px-4 sm:scroll-px-8 auto-cols-[min(76vw,300px)] grid-flow-col gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8">
          {real.map((s, i) => <Card key={i} s={s} />)}
        </ul>
        {note && <p className="mt-4 text-sm text-white/65">{note}</p>}
      </div>
    </section>
  );
}
