"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { site } from "@/lib/config";
import { isTestVisit, metaCookies, track } from "@/lib/track";
import { cn } from "@/lib/utils";

type Values = Record<string, string>;
type Field =
  | { kind: "radio"; name: string; label: string; cols?: 1 | 2; options: [string, string][] }
  | { kind: "select"; name: string; label: string; options: string[] }
  | { kind: "text"; name: string; label: string; type?: "text" | "email" | "tel"; numeric?: "numeric" | "decimal"; auto?: string; hint?: string; optional?: boolean; placeholder?: string; area?: boolean };

const ALL_STEPS: { title: string; fields: Field[] }[] = [
  {
    title: "About You",
    fields: [
      { kind: "radio", name: "goal", label: "What's your main fitness goal?", options: [["lose_5_10", "Lose 5–10 kg"], ["lose_10_plus", "Lose more than 10 kg"], ["tone_strength", "Get stronger and more toned"], ["habits", "Build healthy habits that last"]] },
      { kind: "text", name: "age", label: "What's your age?", numeric: "numeric", placeholder: "Enter your age (e.g. 32)" },
      { kind: "text", name: "weight", label: "What's your current weight?", numeric: "decimal", placeholder: "Enter your weight in kg (e.g. 68)", optional: true },
      { kind: "text", name: "profession", label: "What do you do?", auto: "organization-title", placeholder: "e.g. Software Engineer, Teacher, Doctor", optional: true },
    ],
  },
  {
    title: "Your Contact Details",
    fields: [
      { kind: "text", name: "name", label: "Full name", auto: "name" },
      { kind: "text", name: "email", label: "Email", type: "email", auto: "email" },
      { kind: "text", name: "phone", label: "Phone (WhatsApp)", type: "tel", auto: "tel", hint: "Include your country code, e.g. +91 98765 43210" },
    ],
  },
];

const ERR: Record<string, string> = {
  goal: "Choose the goal closest to yours.", age: "Please enter your age in years, e.g. 32.", weight: "Please enter your weight in kg, e.g. 68, or leave it blank.",
  profession: "Please tell us what you do for work.", name: "Please enter your name.", email: "Please check your email, e.g. name@example.com.",
  phone: "Please enter your phone number with the country code, e.g. +91 98765 43210.",
};

// Fields that may be left empty (still checked when filled in)
const OPTIONAL = new Set(["weight", "profession"]);

/** Topmate's booking page with the name, email and phone already filled in, so nobody types them twice. */
function bookingLink(v: Values) {
  const p = new URLSearchParams();
  if (v.name?.trim()) p.set("name", v.name.trim());
  if (v.email?.trim()) p.set("email", v.email.trim());
  const digits = (v.phone ?? "").replace(/\D/g, "");
  // Only pass a number whose country is clear: with a "+", or a 10-digit Indian mobile
  if ((v.phone ?? "").trim().startsWith("+")) p.set("phone", `+${digits}`);
  else if (/^[6-9]\d{9}$/.test(digits)) p.set("phone", `+91${digits}`);
  const q = p.toString();
  return q ? `${site.bookingUrl}?${q}` : site.bookingUrl;
}

function bad(name: string, v = "") {
  const s = v.trim();
  if (!(name in ERR)) return false;
  if (!s) return !OPTIONAL.has(name);
  if (name === "email") return !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
  if (name === "phone") return !/^\+?[0-9\s\-()]{8,20}$/.test(s);
  if (name === "weight") return !/^\d{2,3}([.,]\d)?$/.test(s) || parseFloat(s.replace(",", ".")) < 30 || parseFloat(s.replace(",", ".")) > 250;
  if (name === "profession") return s.length < 2;
  if (name === "age") return !/^\d{2}$/.test(s) || +s < 16 || +s > 80;
  return false;
}

/** short: leaves out the optional questions (weight, profession). Used on the ads page, /start. */
export default function ApplyForm({ id = "apply-form", heading = "Apply in 3 minutes", intro, short = false }: { id?: string; heading?: string; intro?: string; short?: boolean }) {
  const STEPS = short ? ALL_STEPS.map((s) => ({ ...s, fields: s.fields.filter((f) => !OPTIONAL.has(f.name)) })) : ALL_STEPS;
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>({});
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [done, setDone] = useState(false);
  const started = useRef(false);
  const sending = useRef(false);
  const card = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const utm = useRef<Record<string, string>>({});

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "src"].forEach((k) => { const v = p.get(k); if (v) utm.current[k] = v; });
  }, []);
  useEffect(() => { if (done) resultRef.current?.focus(); }, [done]);

  const set = (name: string, v: string) => {
    if (!started.current) { started.current = true; track("StartApplication", { content_name: "application" }); }
    setValues((o) => ({ ...o, [name]: v }));
    if (errors[name] && !bad(name, v)) setErrors((e) => ({ ...e, [name]: false }));
  };

  const go = (to: number) => {
    setStep(to);
    const top = card.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) card.current?.scrollIntoView({ block: "start" });
  };

  const check = (i: number) => {
    const e: Record<string, boolean> = {};
    STEPS[i].fields.forEach((f) => { if (bad(f.name, values[f.name])) e[f.name] = true; });
    setErrors((o) => ({ ...o, ...e }));
    const first = Object.keys(e)[0];
    if (first) document.querySelector<HTMLElement>(`#${id} [name="${first}"]`)?.focus();
    return !first;
  };

  // Single-choice steps move on by themselves once every group is answered
  const pick = (name: string, v: string) => {
    set(name, v);
    const next = { ...values, [name]: v };
    const s = STEPS[step];
    const onlyRadios = s.fields.every((f) => f.kind === "radio");
    if (onlyRadios && s.fields.every((f) => next[f.name]) && step < STEPS.length - 1) {
      const at = step;
      window.setTimeout(() => setStep((cur) => (cur === at ? at + 1 : cur)), 260);
    }
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (sending.current) return; // a second tap while the first is still sending
    if (!check(step)) return;
    if (values.company) return; // bot trap
    sending.current = true;
    setStatus("sending");
    try {
      if (process.env.NEXT_PUBLIC_DEMO === "1") {
        // Preview build: no backend, so show the result screen without sending anything.
        await new Promise((res) => setTimeout(res, 500));
        setDone(true);
        setStatus("idle");
        window.location.assign(bookingLink(values));
        return;
      }
      // The same event ID goes to the pixel and to the server's Conversions API call, so Meta counts one Lead
      const eventId = `lead-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      const r = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, page: window.location.pathname, submitted_at: new Date().toISOString(), utm: utm.current, ...(isTestVisit() ? {} : { event_id: eventId, ...metaCookies() }) }),
      });
      if (!r.ok) throw new Error(String(r.status));
      track("Lead", { content_name: "application" }, eventId);
      setDone(true);
      setStatus("idle");
      // Leaving for Topmate, where the ₹99 is paid. Give the pixel a moment to send before the page changes.
      track("InitiateCheckout", { value: 99, currency: "INR", content_name: "discovery_call" });
      window.setTimeout(() => window.location.assign(bookingLink(values)), 800);
    } catch {
      sending.current = false;
      setStatus("error");
    }
  };

  const first = (values.name || "").split(" ")[0];

  return (
    <div ref={card} className="scroll-mt-24 rounded-[28px] bg-paper p-6 text-ink shadow-[0_40px_120px_-40px_rgb(95_184_106/.45)] sm:p-9">
      {done ? (
        <div ref={resultRef} tabIndex={-1} className="rise outline-none">
          <h2 className="t-display text-4xl">Thanks{first ? `, ${first}` : ""}. Now choose a time.</h2>
          <p className="mt-4 text-ink/75">Taking you to Bhavika's booking page on Topmate, where you pick a slot for your 30-minute discovery call and pay ₹99 (INR) securely. Your call is confirmed once that payment goes through.</p>
          {/* The details are added on tap, not in the href, so the trackers on this page never see them */}
          <a href={site.bookingUrl} onClick={(e) => { e.preventDefault(); track("Schedule"); window.location.assign(bookingLink(values)); }} className="btn btn-green mt-6 w-full">Choose a time and pay ₹99 <ArrowRight className="arrow h-4 w-4" aria-hidden /></a>
          <p className="mt-3 text-sm text-ink/70">Not redirected? Tap the button above.</p>
        </div>
      ) : (
        <form id={id} onSubmit={submit} noValidate>
          <h2 className="t-display text-3xl sm:text-4xl">{heading}</h2>
          {intro && <p className="mt-3 text-ink/75">{intro}</p>}
          <div aria-hidden className="mt-5 flex gap-1.5">
            {STEPS.map((_, i) => <i key={i} className={cn("h-1.5 flex-1 rounded-full transition-colors", i <= step ? "bg-green" : "bg-ink/10")} />)}
          </div>
          <p aria-live="polite" className="mt-2 text-sm font-semibold text-ink/70">Step {step + 1} of {STEPS.length}: {STEPS[step].title}</p>

          <fieldset key={step} className="rise mt-5 min-w-0">
            <legend className="sr-only">{STEPS[step].title}</legend>
            {STEPS[step].fields.map((f) => {
              const err = errors[f.name];
              const fid = `${id}-${f.name}`;
              return (
                <div key={f.name} className="mb-5 grid gap-2">
                  {f.kind === "radio" ? (
                    <>
                      <span id={`${fid}-l`} className="text-[0.9375rem] font-bold">{f.label}</span>
                      <div role="radiogroup" aria-labelledby={`${fid}-l`} className={cn("grid gap-2", f.cols === 2 && "grid-cols-2")}>
                        {f.options.map(([v, l]) => (
                          <label key={v} className="opt relative">
                            <input type="radio" name={f.name} value={v} checked={values[f.name] === v} onChange={() => pick(f.name, v)} />
                            <span className={cn("flex min-h-[52px] items-center rounded-2xl border-[1.5px] bg-white px-4 py-2.5 text-[0.9375rem] font-semibold leading-snug", err ? "border-red-600" : "border-ink/15")}>{l}</span>
                          </label>
                        ))}
                      </div>
                    </>
                  ) : f.kind === "select" ? (
                    <>
                      <label htmlFor={fid} className="text-[0.9375rem] font-bold">{f.label}</label>
                      <select id={fid} name={f.name} value={values[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)} aria-invalid={!!err}
                        className={cn("min-h-[52px] w-full rounded-2xl border-[1.5px] bg-white px-4 text-base outline-none focus:border-ink focus:ring-4 focus:ring-green/40", err ? "border-red-600" : "border-ink/15")}>
                        <option value="">Select</option>
                        {f.options.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </>
                  ) : (
                    <>
                      <label htmlFor={fid} className="text-[0.9375rem] font-bold">{f.label}{f.optional && <span className="font-normal text-ink/70"> (optional)</span>}</label>
                      {f.hint && <span className="-mt-1 text-[0.8125rem] text-ink/70">{f.hint}</span>}
                      {f.area ? (
                        <textarea id={fid} name={f.name} value={values[f.name] ?? ""} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)}
                          className="min-h-24 w-full rounded-2xl border-[1.5px] border-ink/15 bg-white px-4 py-3 text-base outline-none focus:border-ink focus:ring-4 focus:ring-green/40" />
                      ) : (
                        <input id={fid} name={f.name} type={f.type ?? "text"} autoComplete={f.auto ?? "off"} inputMode={f.numeric ?? (f.type === "tel" ? "tel" : f.type === "email" ? "email" : undefined)}
                          value={values[f.name] ?? ""} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} aria-invalid={!!err}
                          className={cn("min-h-[52px] w-full rounded-2xl border-[1.5px] bg-white px-4 text-base outline-none focus:border-ink focus:ring-4 focus:ring-green/40", err ? "border-red-600" : "border-ink/15")} />
                      )}
                    </>
                  )}
                  {err && <span className="text-[0.8125rem] font-semibold text-red-700">{ERR[f.name]}</span>}
                </div>
              );
            })}
            {step === STEPS.length - 1 && (
              <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden onChange={(e) => set("company", e.target.value)} className="absolute -left-[9999px]" />
            )}
          </fieldset>

          <div className="mt-2 flex gap-2.5">
            {step > 0 && <button type="button" onClick={() => go(step - 1)} className="btn !px-5 shadow-[inset_0_0_0_1.5px_rgb(7_10_7/.25)] hover:shadow-[inset_0_0_0_1.5px_#070a07]">Back</button>}
            {/* The keys matter: without them React turns this same button into the submit button mid-tap, the
                tap submits step 2, and it opens full of errors */}
            {step < STEPS.length - 1 ? (
              <button key="next" type="button" onClick={() => check(step) && go(step + 1)} className="btn btn-ink flex-1">Continue <ArrowRight className="arrow h-4 w-4" aria-hidden /></button>
            ) : (
              <button key="submit" type="submit" disabled={status === "sending"} className="btn btn-green flex-1 disabled:opacity-70">
                {status === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…</> : <>Continue to booking <ArrowRight className="arrow h-4 w-4" aria-hidden /></>}
              </button>
            )}
          </div>
          {step === 0 && (
            <p className="mt-3 text-center text-sm text-ink/70">Step 2: your contact details, then you pick a time and pay ₹99 on Topmate.</p>
          )}
          {step === STEPS.length - 1 && status !== "error" && (
            <p className="mt-3 text-center text-sm text-ink/70">Next: choose a time and pay ₹99 securely on Topmate.</p>
          )}
          {status === "error" && (
            <p role="alert" className="mt-3 text-sm font-semibold text-red-700">
              Sorry, your details didn't send. Please check your connection and try again
              {site.whatsapp ? <> or <a className="underline" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi Bhavika, I'd like to apply for coaching.")}`}>message us on WhatsApp</a></> : null}.
            </p>
          )}
          <p className="mt-4 text-[0.8125rem] text-ink/70">Your information will only be shared with Bhavika and her team to contact you about coaching. <a href="/privacy" className="underline">Read our Privacy Policy.</a></p>
        </form>
      )}
    </div>
  );
}
