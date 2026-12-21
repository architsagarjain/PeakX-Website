"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Phone-only sticky call to action. Hidden while a section with its own call to action (or the form)
 * is on screen, while someone is typing (so it never sits on top of the keyboard), and near the top.
 * Sits above the iPhone home indicator.
 */
export default function MobileCta({ href = "#apply", label = "Apply for coaching", until = "md" }: { href?: string; label?: string; until?: "md" | "lg" }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const zones = document.querySelectorAll("[data-cta-zone], #apply, footer");
    const seen = new Set<Element>();
    let typing = false;
    const update = () => setOn(!typing && seen.size === 0 && window.scrollY > 200);
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      update();
    }, { threshold: 0 });
    zones.forEach((z) => io.observe(z));
    const isField = (t: EventTarget | null) => t instanceof HTMLElement && t.matches("input, select, textarea");
    const onFocusIn = (e: FocusEvent) => { if (isField(e.target)) { typing = true; update(); } };
    const onFocusOut = (e: FocusEvent) => { if (isField(e.target)) { typing = false; update(); } };
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);
  return (
    <div
      aria-hidden={!on}
      className={cn(
        "fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 transition-transform duration-300", until === "lg" ? "lg:hidden" : "md:hidden",
        on ? "translate-y-0" : "pointer-events-none translate-y-[calc(100%+2rem)]"
      )}
    >
      <Link href={href} tabIndex={on ? 0 : -1} className="btn btn-green w-full shadow-[0_16px_40px_-12px_rgb(0_0_0/.8)]">{label}</Link>
    </div>
  );
}
