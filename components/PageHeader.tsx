import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import { btnPrimary, container, eyebrow as eyebrowClass, h1, textMuted } from "@/lib/ui";

export default function PageHeader({
  eyebrow,
  title,
  lead,
  cta,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  cta?: { href: string; label: string };
}) {
  return (
    <section className="hero-banner relative overflow-hidden border-b border-white/5">
      <div aria-hidden="true" className="halftone pointer-events-none absolute inset-0" />
      <div className={`${container} relative py-10 sm:py-14 md:py-[var(--section-spacing)] text-center`}>
        <FadeIn>
          {eyebrow && <p className={eyebrowClass}>{eyebrow}</p>}
          <h1 className={`${h1} mx-auto mt-4 max-w-4xl`}>
            {title}
          </h1>
          {lead && <p className={`mx-auto mt-5 max-w-2xl text-lg ${textMuted} md:text-xl`}>{lead}</p>}
          {cta && (
            <div className="mt-8">
              <Link href={cta.href} className={btnPrimary}>{cta.label}</Link>
            </div>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
