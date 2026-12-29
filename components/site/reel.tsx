"use client";

import { Play } from "lucide-react";
import type { Story } from "@/lib/stories";
import { track } from "@/lib/track";
import { useSolePlayer, youTubeEmbed, youTubeId } from "@/lib/youtube";

/** A client case study: a vertical video (YouTube Short or MP4) behind a photo of the client. Nothing
    loads from YouTube until it's tapped. */
export default function Reel({ s }: { s: Extract<Story, { type: "video" }> }) {
  const [on, play] = useSolePlayer();
  const yt = youTubeId(s.src);
  const title = `${s.name}'s story`;
  return (
    <li className="relative aspect-[9/16] snap-start overflow-hidden rounded-[22px] border border-white/15 bg-black lg:aspect-[4/5]">
      {on && yt ? (
        <iframe src={youTubeEmbed(yt)} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="absolute inset-0 h-full w-full" />
      ) : on ? (
        <video src={s.src} poster={s.poster} controls autoPlay playsInline className="absolute inset-0 h-full w-full object-contain" />
      ) : (
        <button type="button" aria-label={`Play ${title}`} onClick={() => { play(); track("ViewContent", { content_name: `case_study_${s.name.toLowerCase()}` }); }} className="group absolute inset-0 cursor-pointer text-left">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top" />
          <span aria-hidden className="absolute inset-0 bg-linear-to-t from-black via-black/80 via-22% to-transparent to-50%" />
          {s.length && <span className="absolute right-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-semibold text-white">{s.length}</span>}
          <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
            <span className="min-w-0">
              <span className="t-display block text-xl leading-tight text-green lg:text-2xl">{s.result}</span>
              <span className="mt-1 block font-bold leading-snug">{s.name}</span>
              <span className="block text-sm leading-snug text-white/75">{s.meta}</span>
            </span>
            <span aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-green text-ink transition-transform group-hover:scale-105"><Play className="ml-0.5 h-6 w-6 fill-current" /></span>
          </span>
        </button>
      )}
    </li>
  );
}
