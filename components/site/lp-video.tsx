"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";

/**
 * Bhavika's talking-head video for the ads landing page. Plays muted on loop like a Reel; the first
 * tap on "Sound on" restarts it from the beginning with sound. With reduced motion it waits for a tap.
 * Speed: the poster is a priority image (the page's largest paint); the video only starts downloading
 * after the page has loaded, and fades in once it is actually playing.
 */
export default function LpVideo({ src, poster, className }: { src: string; poster: string; className?: string }) {
  const vid = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const heard = useRef(false);

  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setPaused(true); return; }
    const start = () => { v.preload = "auto"; v.load(); v.play().catch(() => setPaused(true)); };
    if (document.readyState === "complete") { const t = window.setTimeout(start, 300); return () => window.clearTimeout(t); }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  const sound = () => {
    const v = vid.current;
    if (!v) return;
    if (!heard.current) {
      heard.current = true;
      v.currentTime = 0;
      track("ViewContent", { content_name: "lp_video_sound" });
    }
    v.muted = !v.muted;
    setMuted(v.muted);
    v.play().then(() => setPaused(false)).catch(() => undefined);
  };

  const play = () => {
    const v = vid.current;
    if (!v) return;
    if (v.preload === "none") { v.preload = "auto"; v.load(); }
    v.play().then(() => setPaused(false)).catch(() => undefined);
  };

  return (
    <div className={cn("relative overflow-hidden bg-carbon", className)}>
      {poster && <Image src={poster} alt="" fill priority fetchPriority="high" sizes="(min-width: 1024px) 420px, 100vw" className="object-cover object-[50%_20%]" />}
      <video
        ref={vid}
        muted
        loop
        playsInline
        preload="none"
        onPause={() => setPaused(true)}
        onPlay={() => setPaused(false)}
        onPlaying={() => setPlaying(true)}
        className={cn("absolute inset-0 h-full w-full object-cover object-[50%_20%] transition-opacity duration-500", playing ? "opacity-100" : "opacity-0")}
        aria-label="Bhavika Agarwal explains how PeakX coaching works"
      >
        <source src={src} type="video/mp4" />
      </video>
      {paused ? (
        <button
          type="button"
          onClick={play}
          aria-label="Play Bhavika's video"
          className="absolute left-1/2 top-1/2 grid h-[76px] w-[76px] -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-green text-ink shadow-[0_12px_40px_-10px_rgb(0_0_0/.8)] transition-transform hover:scale-105"
        >
          <Play className="ml-1 h-8 w-8 fill-current" aria-hidden />
        </button>
      ) : (
        <button
          type="button"
          onClick={sound}
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
          className="absolute right-3 top-3 z-10 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-black/60 px-4 text-sm font-bold backdrop-blur-md transition-colors hover:bg-black/80"
        >
          {muted ? <><VolumeX className="h-4 w-4" aria-hidden /> Sound on</> : <><Volume2 className="h-4 w-4" aria-hidden /> Sound off</>}
        </button>
      )}
    </div>
  );
}
