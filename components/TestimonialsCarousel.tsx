"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Quote } from "lucide-react";
import { display, focus } from "@/lib/ui";

type Testimonial = { quote: string; name: string; role: string };

const AUTOPLAY_MS = 6000;

export default function TestimonialsCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number; lockedAxis: "x" | "y" | null } | null>(null);
  const total = items.length;

  const go = useCallback((next: number) => setIndex(((next % total) + total) % total), [total]);
  const prev = useCallback(() => go(index - 1), [go, index]);
  const next = useCallback(() => go(index + 1), [go, index]);

  useEffect(() => {
    if (paused || dragging || total <= 1) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % total), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, dragging, total]);

  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, lockedAxis: null };
    setPaused(true);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    if (!start || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - start.x;
    const dy = e.touches[0].clientY - start.y;

    if (!start.lockedAxis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      start.lockedAxis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }
    if (start.lockedAxis === "x") {
      setDragging(true);
      setDragX(dx);
    }
  };

  const onTouchEnd = () => {
    if (dragging) {
      if (dragX < -45) next();
      else if (dragX > 45) prev();
    }
    touchStartRef.current = null;
    setDragging(false);
    setDragX(0);
    setPaused(false);
  };

  return (
    <div
      ref={regionRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      className="w-full min-w-0 overflow-x-clip"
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
          className="animate-bob-hover absolute left-1/2 top-0 z-10 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[var(--color-bg)] bg-[var(--color-surface-elevated)] shadow-[0_10px_28px_rgba(21,21,24,0.6)] sm:h-16 sm:w-16"
        >
          <Quote className="h-6 w-6 text-[var(--color-accent)] sm:h-7 sm:w-7" strokeWidth={1.75} />
        </div>

        <div
          className="slanted-panel relative touch-pan-y overflow-hidden rounded-[calc(var(--radius-default)*5)] bg-gradient-to-br from-[#887cff] via-[var(--color-primary)] to-[#5c4ef5] px-5 pb-12 pt-14 sm:px-6 sm:pb-14 sm:pt-16 md:px-16 md:pb-16 md:pt-20"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
        >
          <div className="overflow-hidden">
            <ul
              className={`flex will-change-transform ${
                dragging ? "transition-none" : "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              }`}
              style={{ transform: `translate3d(calc(-${index * 100}% + ${dragX}px), 0, 0)` }}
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
                    <blockquote className="text-base leading-7 text-white sm:text-lg sm:leading-8 md:text-xl md:leading-9">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-6 flex items-center justify-center gap-3 sm:mt-8">
                      <span
                        aria-hidden="true"
                        className={`${display} flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg)]/25 text-base font-semibold text-white ring-2 ring-white/30 sm:h-12 sm:w-12 sm:text-lg`}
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

      <div className="mt-6 flex items-center justify-between gap-4 sm:mt-8">
        <div className="-ml-1.5 flex items-center" role="tablist" aria-label="Choose testimonial">
          {items.map((t, i) => (
            <button
              key={t.name}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => go(i)}
              className={`group flex h-11 items-center rounded-full px-1.5 ${focus}`}
            >
              <span
                aria-hidden="true"
                className={`block h-2.5 rounded-full transition-all duration-[300ms] ease-in-out ${
                  i === index ? "w-6 bg-[var(--color-accent)]" : "w-2.5 bg-white/20 group-hover:bg-white/40"
                }`}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-primary)] text-[var(--color-link)] transition-all duration-[250ms] active:scale-95 [@media(hover:hover)]:hover:bg-[var(--color-primary)] [@media(hover:hover)]:hover:text-white ${focus}`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-primary)] text-[var(--color-link)] transition-all duration-[250ms] active:scale-95 [@media(hover:hover)]:hover:bg-[var(--color-primary)] [@media(hover:hover)]:hover:text-white ${focus}`}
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
