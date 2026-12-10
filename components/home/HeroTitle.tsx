"use client";

import { useEffect, useRef, useState } from "react";
import TechText from "@/components/TechText";
import { display } from "@/lib/ui";

const TITLE = "Loans made simple for every goal";
// One wordmark across three rows: a single TechText canvas, so the sweep,
// selection frame and click ripple move through the whole phrase.
const LINES = ["LOANS MADE", "SIMPLE FOR", "EVERY GOAL"];
const LINE_HEIGHT = 1.15; // baseline-to-baseline, as a multiple of the font size
// Box height for three rows: cap height (~0.72em) + two line advances, plus
// breathing room for the selection frame (TechText fits the block to 92%).
const BOX_HEIGHT = 3.4;
const MAX_SIZE = 60;
const MIN_SIZE = 30;
// Theme lavender (--color-link); used for the highlighted word and the selection frame.
const ACCENT = "#8176FF";
const HIGHLIGHT = "LOANS";

/**
 * Hero heading drawn with React Bits' TechText. A real <h1> stays in the page
 * for screen readers and search engines, and plain text is shown until the
 * client mounts so the title is never blank.
 */
export default function HeroTitle() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<number | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    // ~7.4em comfortably fits the widest row.
    const measure = () => setSize(Math.round(Math.min(MAX_SIZE, Math.max(MIN_SIZE, el.clientWidth / 7.4))));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const ready = size !== null;

  return (
    <div ref={wrapRef} className={`${display} text-white`}>
      <h1 className={ready ? "sr-only" : "text-[clamp(2.375rem,1.4rem+3.6vw,3.75rem)] font-semibold uppercase leading-[1.15]"}>
        {ready
          ? TITLE
          : LINES.map((l) => (
              <span key={l} className="block">
                {l.startsWith(HIGHLIGHT) ? (
                  <>
                    <span className="text-[var(--color-link)]">{HIGHLIGHT}</span>
                    {l.slice(HIGHLIGHT.length)}
                  </>
                ) : (
                  l
                )}
              </span>
            ))}
      </h1>

      {ready && (
        // TechText insets left-aligned text by 5% of its width; widen the box
        // and pull it left so the letters line up with the copy below.
        <div aria-hidden="true" style={{ height: size * BOX_HEIGHT, width: "105.263%", marginLeft: "-5.263%" }}>
          <TechText
            text={LINES.join("\n")}
            lineHeight={LINE_HEIGHT}
            fontWeight={600}
            fontSize={size}
            align="left"
            color="#ffffff"
            highlights={[{ text: HIGHLIGHT, color: ACCENT }]}
            accentColor={ACCENT}
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            intro="none"
            introDuration={2}
            clickKick
            guides={false}
            labels={false}
          />
        </div>
      )}
    </div>
  );
}
