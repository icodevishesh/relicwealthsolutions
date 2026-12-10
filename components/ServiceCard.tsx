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
  direction = "left",
}: {
  service: Service;
  icon?: LucideIcon;
  detailed?: boolean;
  delay?: number;
  direction?: "up" | "left" | "right" | "fade";
}) {
  return (
    <FadeIn delay={delay} direction={direction} className="h-full">
      <article
        id={detailed ? service.slug : undefined}
        className={`service-card group flex h-full flex-col rounded-[calc(var(--radius-default)*3)] border border-white/[0.08] p-5 sm:p-7 md:p-8 ${detailed ? "scroll-mt-28" : ""}`}
      >
        {Icon && (
          <span className="animate-bob-hover mb-6 inline-flex h-12 w-12 items-center justify-center rounded-[calc(var(--radius-default)*2)] bg-[var(--color-primary)]/15 text-[var(--color-primary)] ring-1 ring-inset ring-[var(--color-primary)]/35">
            <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
          </span>
        )}
        <h3 className={`${display} text-lg font-semibold text-[var(--color-link)] transition-colors duration-[300ms] ease-in-out group-hover:text-white md:text-xl`}>{service.title}</h3>
        <p className={`mt-3 text-base ${textMuted}`}>{service.summary}</p>

        {detailed && service.audience && (
          <>
            <p className={`mt-5 ${eyebrow}`}>Who it&apos;s for</p>
            <p className="mt-1 text-base text-[var(--color-text)]">{service.audience}</p>
          </>
        )}
        {detailed && service.includes && (
          <>
            <p className={`mt-5 ${eyebrow}`}>What it includes</p>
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
            className={`-my-2 inline-flex items-center gap-2 self-start rounded-[var(--radius-default)] py-2.5 text-sm font-semibold text-[var(--color-link)] transition-colors duration-[300ms] ease-in-out hover:text-[var(--color-accent)] ${focus}`}
          >
            Learn more
            <ArrowRight className="h-4 w-4 transition-transform duration-[300ms] ease-in-out group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        )}
      </article>
    </FadeIn>
  );
}
