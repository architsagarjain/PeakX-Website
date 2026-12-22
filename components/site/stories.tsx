"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ImageIcon, Play, Quote, Video } from "lucide-react";
import { stories, type Story } from "@/lib/stories";

function Card({ s }: { s: Story }) {
  const [playing, setPlaying] = useState(false);
  const vid = useRef<HTMLVideoElement>(null);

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
      {s.type === "photo" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={s.src} alt={`${s.name}, PeakX client`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <video ref={vid} poster={s.poster} preload="none" playsInline controls={playing} onPause={() => setPlaying(false)} className="absolute inset-0 h-full w-full object-cover">
          <source src={s.src} type="video/mp4" />
        </video>
      )}
      {!playing && <div aria-hidden className="absolute inset-0 bg-[linear-gradient(0deg,rgb(0_0_0/.9),rgb(0_0_0/0)_55%)]" />}
      {s.type === "video" && !playing && (
        <button
          type="button"
          aria-label={`Play ${s.name}'s story`}
          onClick={() => { setPlaying(true); vid.current?.play(); }}
          className="absolute left-1/2 top-1/2 grid h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-green text-ink transition-transform hover:scale-105"
        >
          <Play className="ml-1 h-7 w-7 fill-current" aria-hidden />
        </button>
      )}
      {!playing && meta}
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
  const real = stories.filter((s) => s.type !== "placeholder");
  if (!real.length) return null;
  const step = (d: number) => rail.current?.scrollBy({ left: d * ((rail.current.firstElementChild as HTMLElement)?.offsetWidth + 16), behavior: "smooth" });
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`overflow-hidden bg-black ${small ? "py-8" : compact ? "pb-14 pt-6 sm:pb-20 sm:pt-10" : "py-24 sm:py-36"}`}>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className={`flex flex-wrap items-end justify-between ${small ? "mb-5 gap-4" : "mb-12 gap-8"}`}>
          <div>
            <h2 id={`${id}-title`} className={small ? "t-display text-[1.6rem] leading-tight" : "t-display t-h2 max-w-[13ch]"}>{title}</h2>
            {intro && <p className={small ? "mt-2 text-white/70" : "mt-5 text-lg text-white/70"}>{intro}</p>}
          </div>
          <div className={small ? "hidden" : "flex gap-2"}>
            <button type="button" onClick={() => step(-1)} aria-label="Previous stories" className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-white/20 hover:border-white"><ChevronLeft className="h-5 w-5" /></button>
            <button type="button" onClick={() => step(1)} aria-label="Next stories" className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-white/20 hover:border-white"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>
        <ul ref={rail} className="-mx-4 grid snap-x snap-mandatory scroll-px-4 sm:scroll-px-8 auto-cols-[min(76vw,300px)] grid-flow-col gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8">
          {real.map((s, i) => <Card key={i} s={s} />)}
        </ul>
        {note && <p className="mt-4 text-sm text-white/65">{note}</p>}
      </div>
    </section>
  );
}
