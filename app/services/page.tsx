import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, Car, GraduationCap, House, Landmark, Store, Wallet, type LucideIcon } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PageHeader from "@/components/PageHeader";
import { services } from "@/lib/site";
import { btnPrimary, btnSecondary, card, cardHover, container, h3 } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Services",
  description: "Personal, business, education, vehicle, home, property and MSME loans explained in plain language.",
};

const serviceIcons: Record<string, LucideIcon> = {
  "personal-loans": Wallet,
  "business-loan": Briefcase,
  "education-loan": GraduationCap,
  "vehicle-loan": Car,
  "home-loans": House,
  "loan-against-property": Landmark,
  "msme-loans": Store,
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Explore our services"
        lead="Understand what each service involves, who it is for, and the risks and costs to consider before you decide."
      />
      <section className="py-12 md:py-20">
        <div className={`${container} grid gap-6 md:grid-cols-2`}>
          {services.map((s) => {
            const Icon = serviceIcons[s.slug];
            return (
            <article key={s.slug} id={s.slug} className={`${card} ${cardHover} scroll-mt-28`}>
              <FadeIn>
                {Icon && (
                  <span
                    aria-hidden="true"
                    className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#E8EEE7] text-[#173F35]"
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                )}
                <h2 className={h3}>{s.title}</h2>
                <p className="mt-3 text-base text-[#52615A]">{s.summary}</p>
                <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-[#173F35]">Who it&apos;s for</p>
                <p className="mt-1 text-base">{s.audience}</p>
                <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-[#173F35]">What it includes</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-base">
                  {s.includes.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link href="/contact" className={btnSecondary}>Enquire about this service</Link>
                </div>
              </FadeIn>
            </article>
            );
          })}
        </div>

        <div className={`${container} mt-16`}>
          <FadeIn>
            <p className="rounded-xl bg-[#E8EEE7] p-6 text-base text-[#52615A]">
              Investments are subject to market risk, and returns are not guaranteed. Costs, commissions and
              eligibility vary by product; we will explain these before you decide.
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
