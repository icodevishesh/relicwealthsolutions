"use client";

import { useEffect, useRef, useState } from "react";

type Direction = "up" | "left" | "right" | "fade";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
  slow?: boolean;
}

// Offsets and durations follow the reference's Elementor entrance animations
// (fadeInUp / fadeInLeft / fadeInRight / fadeIn), softened so large blocks
// do not travel a full element height.
const hiddenTransform: Record<Direction, string> = {
  up: "translate-y-8 sm:translate-y-14 opacity-0",
  left: "-translate-x-8 sm:-translate-x-16 opacity-0",
  right: "translate-x-8 sm:translate-x-16 opacity-0",
  fade: "opacity-0",
};

/** Fades and slides content into view once when scrolled into the viewport. */
export default function FadeIn({
  children,
  className = "",
  delay = 0,
  direction = "up",
  slow = false,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [effectiveDelay, setEffectiveDelay] = useState(delay);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    // Keep stagger crisp on phones so fast scrolling never waits on long delays
    if (delay > 180 && window.innerWidth < 640) {
      setEffectiveDelay(Math.min(delay, 180));
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -16px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      style={effectiveDelay ? { transitionDelay: `${effectiveDelay}ms` } : undefined}
      className={`transition-[transform,opacity] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:transition-none ${
        slow ? "duration-[1600ms]" : "duration-[1000ms]"
      } ${visible ? "translate-x-0 translate-y-0 opacity-100" : `${hiddenTransform[direction]} will-change-[transform,opacity]`} ${className}`}
    >
      {children}
    </div>
  );
}
