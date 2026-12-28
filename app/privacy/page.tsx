import type { Metadata } from "next";
import Header from "@/components/site/header";
import { Footer } from "@/components/site/sections";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How PeakX collects, uses and protects the information you share when you apply for coaching.",
  alternates: { canonical: "/privacy" },
};

const sections: [string, string][] = [
  ["Who we are", `PeakX is an online fitness coaching service run by Bhavika Agarwal, based in Bengaluru, India. Contact: ${site.email}.`],
  ["What we collect", "When you apply, we collect what you enter in the form: your main fitness goal, age, profession (optional), current weight (optional), name, email and phone number. We also record the page you applied from and which ad or link brought you here (for example utm_source or fbclid)."],
  ["How we use it", "To review your application, arrange your discovery call and respond to your coaching enquiry, and, if you join, to write and adjust your plans. We don't sell your information."],
  ["Booking and payment", "You choose a time and pay ₹99 for the discovery call on Topmate (topmate.io). When you submit the form we pass your name, email and phone number to Topmate so its booking form is already filled in. Topmate handles the booking and the payment under its own privacy policy. We don't see or store your card or UPI details."],
  ["Advertising and analytics", "This site uses the Meta Pixel and Meta's Conversions API to measure which ads lead to applications. When you submit the form, your email and phone number are sent to Meta in hashed (scrambled) form for this matching. We use Microsoft Clarity to understand how visitors use the site through anonymised session recordings and heatmaps; Clarity hides anything you type into forms. Vercel hosts the site and measures page speed. Our intro video plays through YouTube, which loads only when you press play. You can limit ad tracking in your Facebook and Instagram ad settings and in your browser. Microsoft's privacy statement: https://privacy.microsoft.com/privacystatement"],
  ["Who we share it with", "Bhavika and her assistant coach, and the services that process data on our behalf: the spreadsheet tool that stores applications, Topmate, Meta, Microsoft Clarity and Vercel."],
  ["Your choices", `Email ${site.email} to see, correct or delete the information we hold about you. We reply within 30 days.`],
  ["Health information", "Coaching is not medical advice. Your weight and anything you tell us about a medical condition are used only to prepare for your call and to decide whether coaching is safe and suitable for you."],
];

export default function Privacy() {
  return (
    <>
      <Header minimal ctaHref="/apply" />
      <main id="main" className="mx-auto max-w-[760px] px-4 pb-24 pt-36 sm:px-8">
        <h1 className="t-display t-h2">Privacy policy</h1>
        <p className="mt-6 text-sm text-white/70">Last updated December 2026.</p>
        {sections.map(([h, p]) => (
          <div key={h} className="mt-10">
            <h2 className="t-display text-2xl">{h}</h2>
            <p className="mt-3 text-white/70">{p}</p>
          </div>
        ))}
      </main>
      <Footer />
    </>
  );
}
