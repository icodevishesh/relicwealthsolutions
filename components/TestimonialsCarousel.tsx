"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Quote } from "lucide-react";
import { display, focus } from "@/lib/ui";

type Testimonial = { quote: string; name: string; role: string };

const AUTOPLAY_MS = 6000;

export default function TestimonialsCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);
  const total = items.length;

  const go = useCallback((next: number) => setIndex(((next % total) + total) % total), [total]);
  const prev = useCallback(() => go(index - 1), [go, index]);
  const next = useCallback(() => go(index + 1), [go, index]);

  useEffect(() => {
    if (paused || total <= 1) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % total), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, total]);

  return (
    <div
      ref={regionRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!regionRef.current?.contains(e.relatedTarget as Node)) setPaused(false);
      }}
    >
      <div className="relative pt-8">
        <div
          aria-hidden="true"
          className="animate-bob-hover absolute left-1/2 top-0 z-10 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[var(--color-bg)] bg-[var(--color-surface-elevated)] shadow-[0_10px_28px_rgba(21,21,24,0.6)]"
        >
          <Quote className="h-7 w-7 text-[var(--color-accent)]" strokeWidth={1.75} />
        </div>

        <div className="slanted-panel relative overflow-hidden rounded-[calc(var(--radius-default)*5)] bg-gradient-to-br from-[#887cff] via-[var(--color-primary)] to-[#5c4ef5] px-6 pb-14 pt-16 md:px-16 md:pb-16 md:pt-20">
          <div className="overflow-hidden">
            <ul
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {items.map((t, i) => (
                <li
                  key={t.name}
                  className="w-full shrink-0 px-2"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${total}`}
                >
                  <figure className="mx-auto max-w-3xl text-center">
                    <blockquote className="text-lg leading-8 text-white md:text-xl md:leading-9">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-8 flex items-center justify-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`${display} flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-bg)]/25 text-lg font-semibold text-white ring-2 ring-white/30`}
                      >
                        {t.name.replace(/[^A-Za-z]/g, "").charAt(0) || "•"}
                      </span>
                      <span className="text-left">
                        <span className="block font-[family-name:var(--font-heading)] text-base font-bold text-[#151518]">{t.name}</span>
                        <span className="block text-sm font-medium text-white/90">{t.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
          {items.map((t, i) => (
            <button
              key={t.name}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => go(i)}
              className={`h-2.5 rounded-full transition-all duration-[300ms] ease-in-out ${focus} ${
                i === index ? "w-6 bg-[var(--color-accent)]" : "w-2.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-primary)] text-[var(--color-link)] transition-colors duration-[300ms] ease-in-out hover:bg-[var(--color-primary)] hover:text-white ${focus}`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-primary)] text-[var(--color-link)] transition-colors duration-[300ms] ease-in-out hover:bg-[var(--color-primary)] hover:text-white ${focus}`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
