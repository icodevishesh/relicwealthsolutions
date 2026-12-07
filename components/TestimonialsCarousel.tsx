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
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#8f86ff] to-[#6f63f5] px-6 py-12 md:px-16 md:py-16">
        <Quote className="mx-auto h-10 w-10 fill-white/90 text-white/90" aria-hidden="true" />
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
                      className={`${display} flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-lg font-semibold text-white`}
                    >
                      {t.name.replace(/[^A-Za-z]/g, "").charAt(0) || "•"}
                    </span>
                    <span className="text-left">
                      <span className="block text-base font-semibold text-white">{t.name}</span>
                      <span className="block text-sm text-white/80">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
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
              className={`h-2.5 rounded-full transition-all duration-200 ${focus} ${
                i === index ? "w-6 bg-[#8075ff]" : "w-2.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#8075ff] text-[#8075ff] transition-colors hover:bg-[#8075ff] hover:text-white ${focus}`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#8075ff] text-[#8075ff] transition-colors hover:bg-[#8075ff] hover:text-white ${focus}`}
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
