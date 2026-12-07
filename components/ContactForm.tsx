"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { services, site } from "@/lib/site";
import { btnPrimary, card, display, focus, h3, input, label, textMuted } from "@/lib/ui";

type Method = "email" | "phone";
type Errors = Partial<Record<"name" | "email" | "phone" | "consent", string>>;
type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9][0-9\s-]{7,17}$/;

const errText = "mt-2 text-sm text-[#ff8a8a]";

export default function ContactForm() {
  const [method, setMethod] = useState<Method>("email");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const summaryRef = useRef<HTMLDivElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();

    const next: Errors = {};
    if (!get("name")) next.name = "Enter your full name.";
    else if (get("name").length > 100) next.name = "Name must be 100 characters or fewer.";
    if (method === "email" && !EMAIL_RE.test(get("email"))) next.email = "Enter a valid email address.";
    if (method === "phone" && !PHONE_RE.test(get("phone"))) next.phone = "Enter a valid phone number with country code, for example +91 98765 43210.";
    if (fd.get("consent") !== "on") next.consent = "Please agree so we can respond to your enquiry.";

    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("idle");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: get("name"),
          method,
          email: method === "email" ? get("email") : "",
          phone: method === "phone" ? get("phone") : "",
          topic: get("topic"),
          message: get("message"),
          website: get("website"),
          consent: true,
        }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
    } catch {
      setStatus("error");
      requestAnimationFrame(() => summaryRef.current?.focus());
    }
  }

  if (status === "success") {
    return (
      <div className={card} role="status">
        <h2 className={h3}>Thank you</h2>
        <p className={`mt-3 ${textMuted}`}>
          Your enquiry has been received. Our team will use your selected contact method to respond.
        </p>
      </div>
    );
  }

  const errorList = Object.entries(errors);
  const err = (id: string) => (errors[id as keyof Errors] ? `${id}-error` : undefined);

  return (
    <form onSubmit={onSubmit} noValidate className={`${card} space-y-6`} aria-label="Enquiry form">
      <h2 className={`${display} text-2xl font-semibold text-white`}>Your Detail</h2>

      <div ref={summaryRef} tabIndex={-1} className="outline-none" aria-live="assertive">
        {(errorList.length > 0 || status === "error") && (
          <div role="alert" className="rounded-lg border border-[#5a2a2a] bg-[#2a1618] p-4 text-base text-[#ff9a9a]">
            {status === "error" ? (
              <p>We couldn&apos;t send your enquiry. Please try again or use the contact details on this page.</p>
            ) : (
              <>
                <p className="font-semibold">Please fix the following:</p>
                <ul className="mt-2 list-disc pl-5">
                  {errorList.map(([k, v]) => (
                    <li key={k}>
                      <a href={`#${k}`} className="underline">{v}</a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </div>

      <div>
        <label htmlFor="name" className={label}>Full name <span aria-hidden="true" className="text-[var(--color-accent)]">*</span></label>
        <input id="name" name="name" type="text" autoComplete="name" maxLength={100} required aria-required="true" aria-invalid={!!errors.name} aria-describedby={err("name")} className={input} />
        {errors.name && <p id="name-error" className={errText}>{errors.name}</p>}
      </div>

      <fieldset>
        <legend className={label}>Preferred contact method <span aria-hidden="true" className="text-[var(--color-accent)]">*</span></legend>
        <div className="flex flex-wrap gap-3">
          {(["email", "phone"] as const).map((m) => (
            <label key={m} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-[var(--radius-default)] border px-4 text-base text-[var(--color-text)] transition-colors duration-[300ms] ease-in-out has-[:checked]:border-[var(--color-primary)] has-[:checked]:bg-[var(--color-primary)]/15 border-white/15 bg-[var(--color-surface-alt)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--color-primary)]`}>
              <input type="radio" name="method" value={m} checked={method === m} onChange={() => { setMethod(m); setErrors({}); }} className="size-4 accent-[var(--color-primary)]" />
              {m === "email" ? "Email" : "Phone"}
            </label>
          ))}
        </div>
      </fieldset>

      {method === "email" ? (
        <div>
          <label htmlFor="email" className={label}>Email <span aria-hidden="true" className="text-[var(--color-accent)]">*</span></label>
          <input id="email" name="email" type="email" autoComplete="email" required aria-required="true" aria-invalid={!!errors.email} aria-describedby={err("email")} className={input} />
          {errors.email && <p id="email-error" className={errText}>{errors.email}</p>}
        </div>
      ) : (
        <div>
          <label htmlFor="phone" className={label}>Phone (with country code) <span aria-hidden="true" className="text-[var(--color-accent)]">*</span></label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue="+91 " required aria-required="true" aria-invalid={!!errors.phone} aria-describedby={err("phone")} className={input} />
          {errors.phone && <p id="phone-error" className={errText}>{errors.phone}</p>}
        </div>
      )}

      <div>
        <label htmlFor="topic" className={label}>Topic <span className={`font-normal ${textMuted}`}>(optional)</span></label>
        <select id="topic" name="topic" defaultValue="General enquiry" className={input}>
          <option>General enquiry</option>
          {services.map((s) => (
            <option key={s.slug}>{s.title}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className={label}>Message <span className={`font-normal ${textMuted}`}>(optional)</span></label>
        <textarea id="message" name="message" rows={5} maxLength={1000} onChange={(e) => setMessage(e.target.value)} aria-describedby="message-help" className={`${input} py-3`} />
        <p id="message-help" className={`mt-2 text-sm ${textMuted}`}>
          {message.length}/1000. Please do not send PAN, Aadhaar, account details, passwords, OTPs or financial documents.
        </p>
      </div>

      {/* Honeypot: hidden from people and assistive tech */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input id="consent" name="consent" type="checkbox" required aria-required="true" aria-invalid={!!errors.consent} aria-describedby={err("consent")} className={`mt-1 size-5 shrink-0 accent-[var(--color-primary)] ${focus}`} />
          <label htmlFor="consent" className="text-base text-[var(--color-text)]">
            I agree that {site.name} may use these details to respond to my enquiry, as described in the{" "}
            <Link href="/privacy-policy" className={`text-[var(--color-link)] underline underline-offset-4 hover:text-white ${focus}`}>privacy policy</Link>.
          </label>
        </div>
        {errors.consent && <p id="consent-error" className={errText}>{errors.consent}</p>}
      </div>

      <button type="submit" disabled={status === "submitting"} aria-busy={status === "submitting"} className={`${btnPrimary} w-full sm:w-auto`}>
        {status === "submitting" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
