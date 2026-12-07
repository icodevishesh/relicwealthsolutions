import Link from "next/link";
import {
  Briefcase, Car, GraduationCap, House, Landmark, Store, Wallet,
  Lightbulb, MessagesSquare, Route, ShieldCheck, Check, ArrowRight, type LucideIcon,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import SectionHeading from "@/components/SectionHeading";
import FeatureItem from "@/components/FeatureItem";
import ServiceCard from "@/components/ServiceCard";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import Newsletter from "@/components/Newsletter";
import Placeholder from "@/components/Placeholder";
import { services, testimonials } from "@/lib/site";
import { btnPrimary, btnSecondary, card, container, display, eyebrow, h2, textMuted } from "@/lib/ui";

const serviceIcons: Record<string, LucideIcon> = {
  "personal-loans": Wallet,
  "business-loan": Briefcase,
  "education-loan": GraduationCap,
  "vehicle-loan": Car,
  "home-loans": House,
  "loan-against-property": Landmark,
  "msme-loans": Store,
};

const steps: { t: string; d: string; icon: LucideIcon }[] = [
  { t: "Share your priorities", d: "Tell us what you want to achieve and what is on your mind.", icon: MessagesSquare },
  { t: "Understand the options", d: "We explain the services, costs and risks in plain language.", icon: Lightbulb },
  { t: "Choose your next step", d: "Decide what suits you, at a pace that feels right.", icon: Route },
];

const highlights = [
  { t: "30+ Years Experience", d: "Decades of expertise across India's financial sector." },
  { t: "Continuous Progress", d: "Ongoing guidance tailored as your financial goals evolve." },
  { t: "Collaborative Financial Planning", d: "Working alongside you to build a clear, practical path forward." },
];

const commitments = [
  { t: "Encrypted connections", d: "This website is served over HTTPS so what you send us is encrypted in transit." },
  { t: "Only what we need", d: "Our enquiry form asks for the minimum details required to respond to you." },
  { t: "No sensitive documents by form", d: "Please never send PAN, Aadhaar, account numbers, passwords or OTPs through the website." },
  { t: "Restricted access", d: "Enquiry details are shared only with the people who need them to reply." },
];

const fraudTips = [
  "We will never ask for your OTP, PIN, password or CVV.",
  "We will never ask you to transfer money to a personal account.",
  "Be cautious of urgent messages promising guaranteed or unusually high returns.",
  "Check the website address carefully before entering any details.",
  "If a call or message seems suspicious, end it and contact us using the details on this website.",
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10" />
        <div className={`${container} grid items-center gap-10 py-14 md:py-24 lg:grid-cols-12`}>
          <FadeIn className="lg:col-span-7">
            <p className={eyebrow}>Relic Wealth Solutions</p>
            <h1 className={`${display} mt-4 text-[40px] font-bold leading-[1.1] tracking-tight text-white md:text-[64px]`}>
              Your financial goals. A clearer way, <span className="text-[#8075ff]">forward.</span>
            </h1>
            <p className={`mt-6 max-w-xl text-lg ${textMuted} md:text-xl`}>
              Welcome to Relic Wealth Solutions! With extensive experience in India&apos;s financial sector, we offer expert advice and solutions to help you reach your financial goals.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className={btnPrimary}>Request a conversation</Link>
              <Link href="/services" className={btnSecondary}>Explore services</Link>
            </div>
          </FadeIn>

          <FadeIn delay={120} className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div aria-hidden="true" className="absolute -right-6 -top-6 h-48 w-48 rounded-full bg-[#8075ff]/30 blur-[70px]" />
              <div aria-hidden="true" className="absolute -bottom-8 -left-6 h-40 w-40 rounded-full bg-[#8075ff]/20 blur-[70px]" />
              <Placeholder className="aspect-[4/5] w-full" label="Hero image" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Key highlights strip */}
      <section className="border-y border-white/5 bg-[#121214]">
        <div className={`${container} grid gap-6 py-8 md:grid-cols-3 md:gap-8`}>
          {highlights.map((x, i) => (
            <FadeIn key={x.t} delay={i * 100} className="flex gap-3">
              <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#8075ff]" strokeWidth={1.75} aria-hidden="true" />
              <div>
                <p className="text-lg font-semibold text-white">{x.t}</p>
                <p className={`mt-1 text-base ${textMuted}`}>{x.d}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Mission / approach */}
      <section id="approach" className="relative scroll-mt-24 overflow-hidden py-16 md:py-24">
        <div className={`${container} grid items-center gap-10 lg:grid-cols-12`}>
          <FadeIn className="order-2 lg:order-1 lg:col-span-6">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div aria-hidden="true" className="absolute -left-6 top-10 h-56 w-56 rounded-full bg-[#8075ff]/25 blur-[70px]" />
              <Placeholder className="aspect-square w-full" label="Approach image" />
            </div>
          </FadeIn>
          <div className="order-1 lg:order-2 lg:col-span-6">
            <FadeIn>
              <p className={eyebrow}>Our Mission</p>
              <h2 className={`${h2} mt-4`}>Start with what matters to you.</h2>
              <p className={`mt-4 max-w-xl text-lg ${textMuted}`}>
                A clear, unhurried process built around your priorities and long-term financial wellbeing.
              </p>
            </FadeIn>
            <div className="mt-8 space-y-6">
              {steps.map((s, i) => (
                <FadeIn key={s.t} delay={i * 100}>
                  <FeatureItem icon={s.icon} title={s.t} description={s.d} />
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div aria-hidden="true" className="dot-field pointer-events-none absolute inset-y-0 right-0 w-1/3" />
        <div className={`${container} relative`}>
          <SectionHeading
            align="center"
            eyebrow="Our Services"
            title="Find a starting point for your financial priorities."
            lead="Explore the services available and understand what each involves."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} icon={serviceIcons[s.slug]} delay={(i % 3) * 80} />
            ))}
            <FadeIn delay={80} className="h-full">
              <div className="flex h-full flex-col justify-center rounded-2xl border border-[#8075ff]/30 bg-[#8075ff]/10 p-6 text-center md:p-7">
                <p className={`text-base ${textMuted}`}>
                  We have a range of services to support your financial goals. Explore the full list and what each involves.
                </p>
                <div className="mt-5 flex justify-center">
                  <Link href="/services" className={btnPrimary}>View more</Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24">
        <div className={container}>
          <SectionHeading
            align="center"
            eyebrow="Testimonials"
            title="What clients say about working with us."
            lead="Experiences shared by people who have spoken with us."
            className="mb-12"
          />
          <TestimonialsCarousel items={[...testimonials]} />
        </div>
      </section>

      {/* Security */}
      <section id="security" className="scroll-mt-24 border-t border-white/5 bg-[#121214] py-16 md:py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="Security"
            title="Your trust, handled with care."
            lead="Here is how we approach the privacy of your information, and how you can protect yourself from fraud."
          />
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div>
              <FadeIn><h3 className={`${display} text-xl font-semibold text-white md:text-2xl`}>How we handle your information</h3></FadeIn>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {commitments.map((c, i) => (
                  <li key={c.t}>
                    <FadeIn delay={i * 80} className="h-full">
                      <div className={`${card} h-full`}>
                        <p className="font-semibold text-white">{c.t}</p>
                        <p className={`mt-2 text-base ${textMuted}`}>{c.d}</p>
                      </div>
                    </FadeIn>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <FadeIn><h3 className={`${display} text-xl font-semibold text-white md:text-2xl`}>Staying safe from fraud</h3></FadeIn>
              <ul className="mt-6 space-y-3">
                {fraudTips.map((t, i) => (
                  <li key={t}>
                    <FadeIn delay={i * 60}>
                      <div className="flex gap-3 rounded-xl border border-white/[0.07] bg-[#1b1b20] p-4 text-base text-[#cfcfd6]">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#8075ff]" aria-hidden="true" />
                        <span>{t}</span>
                      </div>
                    </FadeIn>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-16 md:py-24">
        <div className={container}>
          <div className="relative overflow-hidden rounded-[28px] border border-[#8075ff]/30 bg-gradient-to-b from-[#221f3a] to-[#17171c] px-6 py-14 text-center md:px-16 md:py-20">
            <div aria-hidden="true" className="absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-[#8075ff]/25 blur-[70px]" />
            <FadeIn className="relative">
              <h2 className={`${display} text-[30px] font-bold leading-tight text-white md:text-[42px]`}>
                Let&apos;s start with your priorities.
              </h2>
              <p className={`mx-auto mt-4 max-w-xl text-lg ${textMuted}`}>
                Tell us what you would like to discuss. We&apos;ll use your details to respond to your enquiry.
              </p>
              <div className="mt-8 flex justify-center">
                <Link href="/contact" className={`${btnPrimary} gap-2`}>
                  Request a conversation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
