import type { Metadata } from "next";
import {
  Briefcase, Car, GraduationCap, House, Landmark, Store, Wallet,
  Eye, Target, HeartHandshake, type LucideIcon,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import FeatureItem from "@/components/FeatureItem";
import ServiceCard from "@/components/ServiceCard";
import Newsletter from "@/components/Newsletter";
import { services } from "@/lib/site";
import { container, textMuted } from "@/lib/ui";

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

const features = [
  { t: "Clarity first", d: "We explain what each service involves, in plain language, before you decide.", icon: Eye },
  { t: "The right fit", d: "Guidance matched to your situation, goals and eligibility — no one-size-fits-all.", icon: Target },
  { t: "Costs and risks upfront", d: "Understand interest, fees and risks clearly, so there are no surprises.", icon: HeartHandshake },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Explore our services"
        lead="Understand what each service involves, who it is for, and the risks and costs to consider before you decide."
        cta={{ href: "/contact", label: "Request a conversation" }}
      />

      {/* Feature strip */}
      <section className="py-16 md:py-20">
        <div className={container}>
          <div className="grid gap-10 md:grid-cols-3">
            {features.map((f, i) => (
              <FadeIn key={f.t} delay={i * 100}>
                <FeatureItem icon={f.icon} title={f.t} description={f.d} align="center" />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Service cards */}
      <section className="relative overflow-hidden border-t border-white/5 bg-[#121214] py-16 md:py-24">
        <div aria-hidden="true" className="dot-field pointer-events-none absolute inset-y-0 right-0 w-1/3" />
        <div className={`${container} relative`}>
          <SectionHeading
            align="center"
            eyebrow="Our Services"
            title="Services to support your financial goals."
            className="mb-12"
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} icon={serviceIcons[s.slug]} detailed delay={(i % 3) * 80} />
            ))}
          </div>

          <FadeIn className="mt-12">
            <p className={`rounded-2xl border border-white/[0.07] bg-[#1b1b20] p-6 text-base ${textMuted}`}>
              Investments are subject to market risk, and returns are not guaranteed. Costs, commissions and
              eligibility vary by product; we will explain these before you decide.
            </p>
          </FadeIn>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
