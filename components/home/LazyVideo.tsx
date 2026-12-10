"use client";

import { useEffect, useRef } from "react";

/**
 * Muted looping product clip that only downloads and plays while on screen,
 * and stays paused (showing the first frame) for reduced-motion users.
 */
export default function LazyVideo({ src, label, className = "" }: { src: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const vid = ref.current;
    if (!vid) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!vid.src) vid.src = src;
          if (!reduced) vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      // Start loading a little before the clip scrolls into view.
      { rootMargin: "300px 0px" },
    );
    obs.observe(vid);
    return () => obs.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      className={className}
    />
  );
}
