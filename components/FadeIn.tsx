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

const hiddenTransform: Record<Direction, string> = {
  up: "translate-y-7 opacity-0",
  left: "-translate-x-8 opacity-0",
  right: "translate-x-8 opacity-0",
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

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-all ease-out motion-reduce:transform-none motion-reduce:transition-none ${
        slow ? "duration-[1200ms]" : "duration-[700ms]"
      } ${visible ? "translate-x-0 translate-y-0 opacity-100" : hiddenTransform[direction]} ${className}`}
    >
      {children}
    </div>
  );
}
