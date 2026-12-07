import FadeIn from "@/components/FadeIn";
import { eyebrow as eyebrowClass, h2, textMuted } from "@/lib/ui";

/**
 * Reusable section heading: optional eyebrow, title and lead paragraph.
 * `align="center"` matches the centred "Our Service" / "Our Team" headings.
 */
export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <FadeIn className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow && <p className={eyebrowClass}>{eyebrow}</p>}
      <h2 className={`${h2} ${eyebrow ? "mt-4" : ""}`}>{title}</h2>
      {lead && <p className={`mt-4 text-lg ${textMuted}`}>{lead}</p>}
    </FadeIn>
  );
}
