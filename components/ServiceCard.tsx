import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { btnSecondary, cardHover, display, eyebrow, focus, textMuted } from "@/lib/ui";

type Service = {
  slug: string;
  title: string;
  summary: string;
  audience?: string;
  includes?: readonly string[];
};

/**
 * Service card matching the new design: dark card with a purple-tinted top,
 * icon tile, accent title and a "Learn more" link. Pass `detailed` on the
 * Services page to also show audience / what's included and an enquiry button.
 */
export default function ServiceCard({
  service,
  icon: Icon,
  detailed = false,
  delay = 0,
}: {
  service: Service;
  icon?: LucideIcon;
  detailed?: boolean;
  delay?: number;
}) {
  return (
    <FadeIn delay={delay} className="h-full">
      <article
        id={detailed ? service.slug : undefined}
        className={`group flex h-full flex-col rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#221f3a] to-[#17171c] p-6 md:p-7 ${cardHover} ${detailed ? "scroll-mt-28" : ""}`}
      >
        {Icon && (
          <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#8075ff]/15 text-[#8075ff] ring-1 ring-inset ring-[#8075ff]/30">
            <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
          </span>
        )}
        <h3 className={`${display} text-lg font-semibold text-[#8075ff] md:text-xl`}>{service.title}</h3>
        <p className={`mt-3 text-base ${textMuted}`}>{service.summary}</p>

        {detailed && service.audience && (
          <>
            <p className={`mt-5 ${eyebrow} text-xs`}>Who it&apos;s for</p>
            <p className="mt-1 text-base text-[#cfcfd6]">{service.audience}</p>
          </>
        )}
        {detailed && service.includes && (
          <>
            <p className={`mt-5 ${eyebrow} text-xs`}>What it includes</p>
            <ul className={`mt-2 list-disc space-y-1 pl-5 text-base ${textMuted}`}>
              {service.includes.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </>
        )}

        <div className="mt-6 flex-1" />
        {detailed ? (
          <Link href="/contact" className={btnSecondary}>
            Enquire about this service
          </Link>
        ) : (
          <Link
            href={`/services#${service.slug}`}
            className={`inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-[#8075ff] transition-colors hover:text-[#a79dff] ${focus}`}
          >
            Learn more
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        )}
      </article>
    </FadeIn>
  );
}
