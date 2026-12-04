"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";
import { card, cardHover, focus, serif } from "@/lib/ui";

type Testimonial = { quote: string; name: string; role: string };

const AUTOPLAY_MS = 5000;

export default function TestimonialsCarousel({ items }: { items: Testimonial[] }) {
  const [perView, setPerView] = useState(1);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);

  // Responsive slides-per-view: 1 on mobile, 2 on tablet, 3 on desktop.
  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      setPerView(w >= 1024 ? 3 : w >= 640 ? 2 : 1);
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  const pages = Math.max(1, items.length - perView + 1);

  // Keep index in range when perView changes.
  useEffect(() => {
    setIndex((i) => Math.min(i, pages - 1));
  }, [pages]);

  const go = useCallback((next: number) => setIndex(((next % pages) + pages) % pages), [pages]);
  const prev = useCallback(() => go(index - 1), [go, index]);
  const next = useCallback(() => go(index + 1), [go, index]);

  // Autoplay, paused on hover/focus or when the user prefers reduced motion.
  useEffect(() => {
    if (paused || pages <= 1) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % pages), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, pages]);

  return (
    <div
      ref={regionRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!regionRef.current?.contains(e.relatedTarget as Node)) setPaused(false);
      }}
    >
      <div className="overflow-hidden">
        <ul
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * (100 / perView)}%)` }}
        >
          {items.map((t, i) => (
            <li
              key={t.name}
              className="shrink-0 px-3 first:pl-0 last:pr-0"
              style={{ width: `${100 / perView}%` }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${items.length}`}
            >
              <figure className={`${card} ${cardHover} flex h-full flex-col`}>
                <div className="mb-4 flex items-center gap-1" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-[#A68A56] text-[#A68A56]" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className={`${serif} flex-1 text-xl leading-8 text-[#172B25]`}>
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-[#D7DED7] pt-4">
                  <span
                    aria-hidden="true"
                    className={`${serif} flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E8EEE7] text-lg font-medium text-[#173F35]`}
                  >
                    {t.name.replace(/[^A-Za-z]/g, "").charAt(0) || "•"}
                  </span>
                  <span>
                    <span className="block text-base font-semibold text-[#172B25]">{t.name}</span>
                    <span className="block text-sm text-[#52615A]">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => go(i)}
              className={`h-2.5 rounded-full transition-all duration-200 ${focus} ${
                i === index ? "w-6 bg-[#173F35]" : "w-2.5 bg-[#C3CDC4] hover:bg-[#9FAFA2]"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonials"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#173F35] text-[#173F35] transition-colors hover:bg-[#E8EEE7] ${focus}`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonials"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#173F35] text-[#173F35] transition-colors hover:bg-[#E8EEE7] ${focus}`}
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
