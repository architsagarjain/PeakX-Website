"use client";

import Script from "next/script";
import { TEST_VISIT_JS } from "@/lib/track";

/** Meta Pixel. Renders nothing until an ID is set (NEXT_PUBLIC_META_PIXEL_ID). */
export default function Pixel({ id }: { id: string }) {
  if (!id) return null;
  // lazyOnload: loads after the page, so it never delays the first paint or a tap
  return (
    <Script id="meta-pixel" strategy="lazyOnload">{`
      if (!${TEST_VISIT_JS}) {
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
      document,'script','https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '${id}'); fbq('track', 'PageView');
      }
    `}</Script>
  );
}
