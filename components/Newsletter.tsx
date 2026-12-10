"use client";

import { useState } from "react";
import { container, display, focus } from "@/lib/ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * "Keep Updated About Our Product" block from the new design. The site has no
 * newsletter backend, so this confirms the subscription client-side without
 * sending anything over the network.
 */
export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setDone(true);
  }

  return (
    <section className="pb-16 md:pb-[var(--section-spacing)]">
      <div className={container}>
        <div className="relative overflow-hidden rounded-[30px] bg-[linear-gradient(210deg,#8176FF_0%,#6B5EFF_100%)] px-6 py-10 md:p-[60px]">
          <div aria-hidden="true" className="halftone-light pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative grid items-center gap-8 md:grid-cols-2">
            <h2 className={`${display} text-3xl font-semibold leading-tight text-white md:text-4xl`}>
              Stay updated on loans and offers
            </h2>
            <div>
              {done ? (
                <p className="rounded-[var(--radius-default)] bg-white px-6 py-4 text-center text-base font-medium text-[var(--color-bg)]" role="status">
                  Thanks — we&apos;ll keep you posted.
                </p>
              ) : (
                <form onSubmit={onSubmit} noValidate aria-label="Newsletter signup">
                  <div className="flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-sm sm:flex-row sm:items-center sm:gap-0 sm:rounded-full sm:p-1.5">
                    <label htmlFor="newsletter-email" className="sr-only">Your email address</label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your Email Address"
                      className="min-h-10 min-w-0 flex-1 bg-transparent px-3 text-sm text-[var(--color-bg)] placeholder:text-[var(--color-secondary)] focus:outline-none sm:px-5 sm:text-base"
                    />
                    <button
                      type="submit"
                      className={`btn-gradient min-h-11 shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[1.2px] text-white sm:px-7 sm:py-3 sm:text-sm sm:tracking-[1.5px] ${focus}`}
                    >
                      Submit
                    </button>
                  </div>
                  {error && <p className="mt-2 px-2 text-sm text-[var(--color-accent)]">{error}</p>}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
