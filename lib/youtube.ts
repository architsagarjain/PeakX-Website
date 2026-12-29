import { useEffect, useRef, useState } from "react";

/** The video id from any YouTube link (watch, youtu.be, shorts, embed, live), or null for a file. */
export function youTubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  return m?.[1] ?? null;
}

export const youTubeEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;

/** Play state for a tap-to-play video. Starting one stops the others on the page, so two never talk at once. */
export function useSolePlayer() {
  const [on, setOn] = useState(false);
  const me = useRef({});
  useEffect(() => {
    const other = (e: Event) => { if ((e as CustomEvent).detail !== me.current) setOn(false); };
    window.addEventListener("peakx:play", other);
    return () => window.removeEventListener("peakx:play", other);
  }, []);
  const play = () => { window.dispatchEvent(new CustomEvent("peakx:play", { detail: me.current })); setOn(true); };
  return [on, play] as const;
}
