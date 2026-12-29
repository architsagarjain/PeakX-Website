"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { track } from "@/lib/track";

/**
 * A long landscape video (16:9) that plays only when tapped, with sound and controls.
 * `src` can be an MP4 file (/media/...) or a YouTube link. Nothing downloads until the tap,
 * so it costs the page no speed: a YouTube player loads only then, and an MP4 only fetches
 * its first frames once play starts. With no `src` yet, it shows an empty box that holds the space.
 */
function youTubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  return m?.[1] ?? null;
}

export default function IntroVideo({ src, poster, title, length, priority = false }: { src: string; poster?: string; title: string; length?: string; priority?: boolean }) {
  const [on, setOn] = useState(false);
  const yt = youTubeId(src);
  const cover = poster || (yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : "");
  const start = () => { setOn(true); track("ViewContent", { content_name: "intro_video" }); };

  if (!src) {
    return (
      <div className="grid aspect-video w-full place-items-center rounded-[20px] border border-white/15 bg-carbon-2">
        <div className="grid justify-items-center gap-3 text-white/70">
          <span aria-hidden className="grid h-16 w-16 place-items-center rounded-full border border-white/25"><Play className="ml-1 h-7 w-7" /></span>
          <p className="text-sm font-semibold">Video coming soon</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[20px] bg-carbon-2">
      {on && yt ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full"
        />
      ) : on ? (
        <video src={src} poster={cover || undefined} controls autoPlay playsInline preload="metadata" className="absolute inset-0 h-full w-full bg-black object-contain" />
      ) : (
        <button type="button" onClick={start} aria-label={`Play video: ${title}`} className="group absolute inset-0 cursor-pointer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {cover && <img src={cover} alt="" loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" className="absolute inset-0 h-full w-full object-cover" />}
          <span aria-hidden className="absolute inset-0 bg-black/10" />
          {/* On the empty wall to the right: in the middle it would cover Bhavika's face or name */}
          <span aria-hidden className="absolute left-[83%] top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-green text-ink lg:h-24 lg:w-24 shadow-[0_10px_30px_-8px_rgb(0_0_0/.7)] transition-transform group-hover:scale-105">
            <Play className="ml-1 h-7 w-7 fill-current lg:h-10 lg:w-10" />
          </span>
          {length && <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-semibold text-white">{length}</span>}
        </button>
      )}
    </div>
  );
}
