import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import { btnPrimary, container, display, eyebrow as eyebrowClass, textMuted } from "@/lib/ui";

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
      <div className={`${container} relative py-16 text-center md:py-24`}>
        <FadeIn>
          {eyebrow && <p className={eyebrowClass}>{eyebrow}</p>}
          <h1 className={`${display} mx-auto mt-4 max-w-4xl text-[34px] leading-[1.1] font-bold tracking-tight text-white md:text-[52px]`}>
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
