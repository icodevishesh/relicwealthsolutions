"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import { cardHover, display, focus, textMuted } from "@/lib/ui";

export type TeamMember = {
  name: string;
  role: string;
  image: string;
  bio: string;
};

function TeamCard({ member, sizes }: { member: TeamMember; sizes: string }) {
  return (
    <div
      className={`flex h-full flex-col items-center rounded-[calc(var(--radius-default)*3)] border border-white/[0.08] bg-gradient-to-b from-[var(--color-surface-elevated)] to-[var(--color-surface)] p-6 text-center ${cardHover}`}
    >
      <div className="relative h-28 w-28 overflow-hidden rounded-full ring-2 ring-[var(--color-primary)]/50">
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes={sizes}
          className="object-cover object-top"
        />
      </div>
      <h3 className={`${display} mt-5 text-lg font-semibold text-white`}>{member.name}</h3>
      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">{member.role}</p>
      <p className={`mt-3 text-sm leading-relaxed ${textMuted}`}>{member.bio}</p>
    </div>
  );
}

export default function TeamCarousel({ members }: { members: TeamMember[] }) {
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number; lockedAxis: "x" | "y" | null } | null>(null);
  const total = members.length;

  const go = useCallback((next: number) => setIndex(((next % total) + total) % total), [total]);
  const prev = useCallback(() => go(index - 1), [go, index]);
  const next = useCallback(() => go(index + 1), [go, index]);

  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, lockedAxis: null };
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
  };

  return (
    <>
      {/* Phone view carousel */}
      <div role="region" aria-roledescription="carousel" aria-label="Our team" className="mt-10 sm:hidden">
        <div
          className="touch-pan-y overflow-hidden"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
        >
          <ul
            className={`flex will-change-transform ${
              dragging ? "transition-none" : "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            }`}
            style={{ transform: `translate3d(calc(-${index * 100}% + ${dragX}px), 0, 0)` }}
          >
            {members.map((m, i) => (
              <li
                key={m.name}
                className="w-full shrink-0 px-1"
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${total}`}
              >
                <TeamCard member={m} sizes="112px" />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="-ml-1.5 flex items-center" role="tablist" aria-label="Choose team member">
            {members.map((m, i) => (
              <button
                key={m.name}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show ${m.name}`}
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
              aria-label="Previous team member"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-default)] border border-[var(--color-primary)] text-[var(--color-link)] transition-all duration-[250ms] active:scale-95 [@media(hover:hover)]:hover:bg-[var(--color-primary)] [@media(hover:hover)]:hover:text-white ${focus}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next team member"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-default)] border border-[var(--color-primary)] text-[var(--color-link)] transition-all duration-[250ms] active:scale-95 [@media(hover:hover)]:hover:bg-[var(--color-primary)] [@media(hover:hover)]:hover:text-white ${focus}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Tablet / desktop grid */}
      <ul className="mt-10 hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-4">
        {members.map((m, i) => (
          <li key={m.name}>
            <FadeIn delay={i * 80} className="h-full">
              <TeamCard member={m} sizes="(min-width: 1024px) 25vw, 50vw" />
            </FadeIn>
          </li>
        ))}
      </ul>
    </>
  );
}
