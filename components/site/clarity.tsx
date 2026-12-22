"use client";

import Script from "next/script";
import { TEST_VISIT_JS } from "@/lib/track";

/** Microsoft Clarity. Renders nothing until an ID is set (NEXT_PUBLIC_CLARITY_ID). */
export default function Clarity({ id }: { id: string }) {
  if (!id) return null;
  // lazyOnload: loads after the page, so it never delays the first paint or a tap
  return (
    <Script id="ms-clarity" strategy="lazyOnload">{`
      if (!${TEST_VISIT_JS}) (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "${id}");
    `}</Script>
  );
}
