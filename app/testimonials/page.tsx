import type { Metadata } from "next";
import Link from "next/link";
import { Star } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PageHeader from "@/components/PageHeader";
import { testimonials as items } from "@/lib/site";
import { btnPrimary, card, cardHover, container, serif } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Experiences shared by clients.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader eyebrow="Testimonials" title="What clients say" lead="Experiences shared by people who have spoken with us." />
      <section className="py-12 md:py-20">
        <div className={container}>
          <FadeIn>
            <p className="mb-8 rounded-xl border border-[#8075ff]/40 bg-[#8075ff]/10 p-4 text-base text-[#9a9aa6]" role="note">
              <strong className="text-white">Sample content.</strong> These testimonials are placeholders for layout
              only. Replace them with approved, verifiable client stories before publishing.
            </p>
          </FadeIn>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((t, i) => (
              <li key={t.name}>
                <FadeIn delay={(i % 3) * 80} className="h-full">
                  <figure className={`${card} ${cardHover} flex h-full flex-col`}>
                    <div className="mb-4 flex items-center gap-1" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-[#8075ff] text-[#8075ff]" aria-hidden="true" />
                      ))}
                    </div>
                    <blockquote className={`${serif} flex-1 text-xl leading-8 text-white`}>
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-6 border-t border-white/10 pt-4">
                      <p className="text-base font-semibold text-white">{t.name}</p>
                      <p className="text-sm text-[#9a9aa6]">{t.role}</p>
                    </figcaption>
                  </figure>
                </FadeIn>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link href="/contact" className={btnPrimary}>Request a conversation</Link>
          </div>
        </div>
      </section>
    </>
  );
}
