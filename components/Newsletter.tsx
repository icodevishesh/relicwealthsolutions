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
    <section className="pb-16 md:pb-24">
      <div className={container}>
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#8f86ff] to-[#6f63f5] px-6 py-10 md:px-14 md:py-14">
          <div aria-hidden="true" className="halftone-light pointer-events-none absolute inset-0" />
          <div className="relative grid items-center gap-8 md:grid-cols-2">
            <h2 className={`${display} text-3xl font-bold leading-tight text-white md:text-4xl`}>
              Keep Updated About Our Product
            </h2>
            <div>
              {done ? (
                <p className="rounded-full bg-white px-6 py-4 text-center text-base font-medium text-[#151517]" role="status">
                  Thanks — we&apos;ll keep you posted.
                </p>
              ) : (
                <form onSubmit={onSubmit} noValidate aria-label="Newsletter signup">
                  <div className="flex items-center rounded-full bg-white p-1.5 shadow-sm">
                    <label htmlFor="newsletter-email" className="sr-only">Your email address</label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your Email Address"
                      className={`min-w-0 flex-1 bg-transparent px-5 text-base text-[#151517] placeholder:text-[#8a8a93] focus:outline-none`}
                    />
                    <button
                      type="submit"
                      className={`shrink-0 rounded-full bg-[#8075ff] px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#6f63f5] ${focus}`}
                    >
                      Submit
                    </button>
                  </div>
                  {error && <p className="mt-2 px-2 text-sm text-white">{error}</p>}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
