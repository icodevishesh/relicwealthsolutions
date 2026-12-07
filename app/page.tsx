import Link from "next/link";
import {
  Briefcase, Car, GraduationCap, House, Landmark, Store, Wallet,
  Lightbulb, MessagesSquare, Route, ShieldCheck, Check, ArrowRight,
  Lock, FileCheck2, EyeOff, UserCheck, Calculator, TrendingUp, IndianRupee, type LucideIcon,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import SectionHeading from "@/components/SectionHeading";
import FeatureItem from "@/components/FeatureItem";
import ServiceCard from "@/components/ServiceCard";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import Newsletter from "@/components/Newsletter";
import { services, testimonials } from "@/lib/site";
import { btnPrimary, card, container, display, eyebrow, focus, h1, h2, sectionPad, textMuted } from "@/lib/ui";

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
  { t: "Encrypted HTTPS", d: "This website is served over HTTPS so what you send us is encrypted in transit.", icon: Lock },
  { t: "Only what we need", d: "Our enquiry form asks for the minimum details required to respond to you.", icon: FileCheck2 },
  { t: "No sensitive docs", d: "Never send PAN, Aadhaar, account numbers, passwords or OTPs through the website.", icon: EyeOff },
  { t: "Restricted access", d: "Enquiry details are shared only with the people who need them to reply.", icon: UserCheck },
];

const fraudTips = [
  "We will never ask for your OTP, PIN, password or CVV.",
  "We will never ask you to transfer money to a personal account.",
  "Be cautious of urgent messages promising guaranteed or unusually high returns.",
  "Check the website address carefully before entering any details.",
  "If a call or message seems suspicious, end it and contact us directly.",
];

const featuredServiceSlugs = new Set([
  "personal-loans",
  "business-loan",
  "education-loan",
  "home-loans",
  "msme-loans",
]);

export default function HomePage() {
  const featuredServices = services.filter((s) => featuredServiceSlugs.has(s.slug));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-[var(--color-primary)]/15 blur-[120px]" />
        <div className={`${container} grid min-h-[calc(100vh-90px)] items-center gap-12 py-14 md:py-[var(--section-spacing)] lg:grid-cols-12`}>
          <FadeIn direction="left" className="lg:col-span-6">
            <p className={eyebrow}>Relic Wealth Solutions</p>
            <h1 className={`${h1} mt-4 uppercase`}>
              <span className="text-[var(--color-primary)]">Clearer</span> financial goals, forward.
            </h1>
            <p className={`mt-6 max-w-xl text-lg ${textMuted} md:text-xl`}>
              Welcome to Relic Wealth Solutions! With extensive experience in India&apos;s financial sector, we offer expert advice and solutions to help you reach your financial goals.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link href="/contact" className={btnPrimary}>Request a conversation</Link>
              <Link
                href="/services"
                className={`inline-flex items-center gap-2 font-[family-name:var(--font-heading)] text-sm font-semibold uppercase tracking-[1.5px] text-white transition-colors duration-[300ms] ease-in-out hover:text-[var(--color-link)] ${focus}`}
              >
                Explore services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>

          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[460px] py-6">
              {/* Angled purple arch backdrop + accent pill streak (iZPAY hero composition) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-10 top-4 h-[430px] w-[290px] -rotate-12 rounded-[145px] bg-gradient-to-b from-[#8b7ffe] via-[var(--color-primary)]/60 to-transparent opacity-80 blur-[1px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 right-3 h-28 w-7 -rotate-12 rounded-full bg-gradient-to-b from-[var(--color-primary)] to-transparent opacity-70"
              />

              {/* Tilted dark-mode financial dashboard mockup */}
              <FadeIn direction="up">
                <div className="relative mx-auto w-[290px] -rotate-6 rounded-[34px] border border-white/15 bg-gradient-to-b from-[#20202a] to-[#131318] p-5 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.85)] sm:w-[310px]">
                  <div className="flex items-center justify-between text-xs text-[var(--color-secondary)]">
                    <span className="font-semibold text-white">Goal Planner</span>
                    <span className="rounded-full bg-[var(--color-primary)]/20 px-2.5 py-0.5 text-[11px] font-medium text-[var(--color-link)]">Active</span>
                  </div>
                  <p className="mt-4 text-xs uppercase tracking-wider text-[var(--color-secondary)]">Estimated Loan Plan</p>
                  <p className={`${display} mt-1 text-2xl font-bold text-white`}>₹25,00,000</p>

                  <div className="mt-5 grid grid-cols-4 gap-2 text-center">
                    {[
                      { label: "Home", Icon: House },
                      { label: "Business", Icon: Briefcase },
                      { label: "Personal", Icon: Wallet },
                      { label: "EMI", Icon: Calculator },
                    ].map(({ label, Icon }) => (
                      <div key={label} className="rounded-[calc(var(--radius-default)*2)] border border-white/5 bg-white/[0.03] py-2.5">
                        <Icon className="mx-auto h-4 w-4 text-[var(--color-link)]" aria-hidden="true" />
                        <span className="mt-1 block text-[10px] text-[var(--color-secondary)]">{label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-[calc(var(--radius-default)*2)] border border-white/5 bg-[#14141a] p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-secondary)]">Next Steps</p>
                    <div className="mt-2.5 space-y-2.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-[var(--color-text)]">Eligibility Check</span>
                        <span className="font-semibold text-emerald-400">Ready</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[var(--color-text)]">Rate Comparison</span>
                        <span className="font-semibold text-[var(--color-accent)]">3 Lenders</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[var(--color-text)]">Monthly EMI</span>
                        <span className="font-semibold text-[var(--color-link)]">₹22,493</span>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Top-right floating Efficiency/Clarity donut card */}
              <FadeIn direction="right" delay={120} className="absolute -right-2 -top-2 z-10 sm:right-0">
                <div className="animate-float-slow">
                  <div className="animate-bob-hover w-48 rounded-[calc(var(--radius-default)*3)] border border-white/15 bg-[#1b1b23]/95 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur">
                    <div className="flex items-center justify-between text-xs font-semibold text-white">
                      <span>Loan Clarity</span>
                      <TrendingUp className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                    </div>
                    <div className="my-3 flex items-center justify-center">
                      <div
                        className="relative h-20 w-20 rounded-full"
                        style={{
                          background: "conic-gradient(var(--color-primary) 0 58%, #34d399 58% 82%, var(--color-accent) 82% 100%)",
                          mask: "radial-gradient(circle at center, transparent 48%, #000 49%)",
                          WebkitMask: "radial-gradient(circle at center, transparent 48%, #000 49%)",
                        }}
                      />
                    </div>
                    <div className="flex justify-between text-[11px]">
                      <div>
                        <span className="block text-[var(--color-secondary)]">Principal</span>
                        <span className="font-semibold text-emerald-400">58% ↑</span>
                      </div>
                      <div className="text-right">
                        <span className="block text-[var(--color-secondary)]">Tenure</span>
                        <span className="font-semibold text-[var(--color-link)]">15 yrs</span>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Bottom-left overlapping floating pill badge */}
              <FadeIn direction="up" delay={240} className="absolute -bottom-1 left-0 z-10 sm:left-4">
                <div className="animate-bob-hover flex items-center gap-3 rounded-full border border-white/10 bg-[#1a1a22]/95 py-2.5 pl-3 pr-5 shadow-[0_18px_40px_rgba(0,0,0,0.65)] backdrop-blur">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#8c80ff] to-[var(--color-primary)] text-white">
                    <IndianRupee className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className={`${display} text-sm font-bold uppercase tracking-wider text-[var(--color-link)]`}>
                    Clear Guidance
                  </span>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Key highlights strip */}
      <section className="border-y border-white/5 bg-[var(--color-surface-alt)]">
        <div className={`${container} grid gap-6 py-8 md:grid-cols-3 md:gap-8`}>
          {highlights.map((x, i) => (
            <FadeIn key={x.t} delay={i * 100} className="animate-bob-hover flex gap-3">
              <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[var(--color-accent)]" strokeWidth={1.75} aria-hidden="true" />
              <div>
                <p className="font-[family-name:var(--font-heading)] text-lg font-semibold text-white">{x.t}</p>
                <p className={`mt-1 text-base ${textMuted}`}>{x.d}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Mission / approach — "Manage Everything in Your Hand" split layout */}
      <section id="approach" className={`relative scroll-mt-24 overflow-hidden ${sectionPad}`}>
        <div className={`${container} grid items-center gap-12 lg:grid-cols-12`}>
          <FadeIn direction="left" className="order-2 lg:order-1 lg:col-span-6">
            <div className="relative mx-auto max-w-[440px] py-4">
              <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#8c80ff]/45 to-[var(--color-primary)]/10 blur-[2px]" />
              {/* Tilted dark advisory card peeking behind on left */}
              <div
                aria-hidden="true"
                className="animate-bob-hover absolute left-2 top-20 hidden w-48 -rotate-12 rounded-2xl border border-white/15 bg-gradient-to-br from-[#1b1a26] to-[#0f0f14] p-4 shadow-2xl sm:block"
              >
                <div className="flex items-center justify-between">
                  <span className={`${display} text-xs font-bold text-white`}>RELIC WEALTH</span>
                  <span className="h-3 w-5 rounded-sm bg-[var(--color-accent)]/80" />
                </div>
                <p className="mt-10 text-[10px] tracking-widest text-[var(--color-secondary)]">PERSONAL STRATEGY</p>
                <p className="mt-1 text-xs font-semibold text-[var(--color-link)]">TAILORED PLAN</p>
              </div>

              {/* Front dark advisory phone/summary card */}
              <div className="animate-bob-hover relative ml-auto w-[285px] rounded-[28px] border border-white/15 bg-gradient-to-b from-[#20202b] to-[#14141a] p-5 shadow-[0_28px_60px_-15px_rgba(0,0,0,0.8)] sm:w-[310px]">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className={`${display} text-sm font-semibold text-white`}>Your Roadmap</span>
                  <span className="text-xs font-medium text-[var(--color-accent)]">3 Steps</span>
                </div>
                <div className="mt-4 space-y-3">
                  {steps.map((s, idx) => (
                    <div key={s.t} className="rounded-[calc(var(--radius-default)*2)] border border-white/5 bg-white/[0.03] p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[var(--color-link)]">0{idx + 1}. {s.t}</span>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      </div>
                      <p className="mt-1 text-xs text-[var(--color-secondary)]">{s.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <FadeIn direction="right">
              <p className={eyebrow}>Our Mission</p>
              <h2 className={`${h2} mt-4`}>Start with what matters to you.</h2>
              <p className={`mt-4 max-w-xl text-lg ${textMuted}`}>
                A clear, unhurried process built around your priorities and long-term financial wellbeing.
              </p>
            </FadeIn>
            <div className="mt-8 space-y-6">
              {steps.map((s, i) => (
                <FadeIn key={s.t} direction="right" delay={120 + i * 100}>
                  <FeatureItem icon={s.icon} title={s.t} description={s.d} />
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Split 2 — "Enjoy Various Merchant's Promos" style EMI Planner showcase */}
      <section className={`relative overflow-hidden ${sectionPad}`}>
        <div className={`${container} grid items-center gap-12 lg:grid-cols-12`}>
          <FadeIn direction="left" className="lg:col-span-6">
            <p className={eyebrow}>Smart Planning</p>
            <h2 className={`${h2} mt-4`}>Know your numbers before you commit.</h2>
            <p className={`mt-5 max-w-xl text-lg ${textMuted}`}>
              Compare loan amounts, interest rates, and repayment tenures side by side in plain language—so every decision feels predictable and unhurried.
            </p>
            <div className="mt-8">
              <Link href="/emi-calculator" className={btnPrimary}>Try EMI calculator</Link>
            </div>
          </FadeIn>

          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[460px] pb-20 pl-6 pr-6">
              {/* Slanted perspective dark card frame */}
              <FadeIn direction="right">
                <div className="slanted-media relative overflow-hidden rounded-[calc(var(--radius-default)*5)] border border-white/10 bg-gradient-to-br from-[#23203d] via-[#1a1929] to-[#131318] p-8 pb-12 shadow-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">Repayment Clarity</p>
                  <p className={`${display} mt-2 text-2xl font-bold text-white`}>Side-by-side Tenure View</p>
                  <p className={`mt-2 text-sm ${textMuted}`}>See how tenure changes monthly outflow and total interest payable.</p>

                  <div className="mt-6 space-y-3">
                    {[
                      { tenure: "3 Years", emi: "₹31,800 / mo", pct: "84%" },
                      { tenure: "5 Years", emi: "₹20,758 / mo", pct: "62%" },
                      { tenure: "7 Years", emi: "₹16,089 / mo", pct: "48%" },
                    ].map((row) => (
                      <div key={row.tenure} className="rounded-[calc(var(--radius-default)*2)] border border-white/5 bg-black/25 p-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-white">{row.tenure}</span>
                          <span className="font-semibold text-[var(--color-link)]">{row.emi}</span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div className="h-full rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)]" style={{ width: row.pct }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* Floating EMI Snapshot bar-chart card (bottom-left) */}
              <FadeIn direction="up" delay={180} className="absolute bottom-0 left-0 z-10">
                <div className="animate-bob-hover w-56 rounded-[calc(var(--radius-default)*3)] border border-white/15 bg-[#1b1b23]/95 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.7)] backdrop-blur">
                  <div className="flex items-center justify-between text-xs font-semibold text-white">
                    <span>Interest vs Principal</span>
                    <span className="text-[var(--color-accent)]">Live</span>
                  </div>
                  <div className="mt-3 flex h-16 items-end justify-between gap-2 px-1">
                    {[42, 65, 54, 80, 60, 74].map((h, idx) => (
                      <div key={idx} className="flex h-full flex-1 items-end gap-0.5">
                        <div className="w-full rounded-t bg-emerald-400/85" style={{ height: `${h}%` }} />
                        <div className="w-full rounded-t bg-[var(--color-primary)]" style={{ height: `${Math.max(25, 100 - h)}%` }} />
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 flex justify-between text-[10px] text-[var(--color-secondary)]">
                    <span>Yr 1</span><span>Yr 2</span><span>Yr 3</span><span>Yr 4</span><span>Yr 5</span><span>Yr 6</span>
                  </div>
                </div>
              </FadeIn>

              {/* Floating vertical column of 4 purple circular icon badges (right edge) */}
              <FadeIn direction="fade" slow delay={350} className="absolute right-0 top-6 z-10 flex flex-col gap-3">
                {[Wallet, House, Briefcase, GraduationCap].map((Icon, idx) => (
                  <span
                    key={idx}
                    className="animate-bob-hover inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#8c80ff] to-[var(--color-primary)] text-white shadow-[0_8px_20px_rgba(118,105,254,0.55)]"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                ))}
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Services — iZPAY 3x2 grid with right-side halftone dot wave */}
      <section className={`relative overflow-hidden ${sectionPad}`}>
        <div aria-hidden="true" className="dot-field pointer-events-none absolute inset-y-0 right-0 w-1/3" />
        <div className={`${container} relative`}>
          <SectionHeading
            align="center"
            eyebrow="Our Services"
            title="Find a starting point for your financial priorities."
            lead="Explore the services available and understand what each involves."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((s, i) => (
              <ServiceCard key={s.slug} service={s} icon={serviceIcons[s.slug]} direction="left" delay={i * 150} />
            ))}
            <FadeIn direction="right" delay={750} className="h-full">
              <div className="flex h-full flex-col justify-center p-6 text-center md:p-7">
                <p className={`text-base ${textMuted}`}>
                  We have a full range of loan and financial services to support your goals. Explore all 7 services and what each involves.
                </p>
                <div className="mt-6 flex justify-center">
                  <Link href="/services" className={btnPrimary}>View more</Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Testimonials — Slanted purple card + top-center quote badge */}
      <section className={sectionPad}>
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

      {/* Security — iZPAY "Support Payment From Every Platform" split layout */}
      <section id="security" className={`scroll-mt-24 border-t border-white/5 bg-[var(--color-surface-alt)] ${sectionPad}`}>
        <div className={container}>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <FadeIn direction="left" className="lg:col-span-6">
              <p className={eyebrow}>Security</p>
              <h2 className={`${h2} mt-4`}>Your trust, handled with care.</h2>
              <p className={`mt-4 max-w-xl text-lg ${textMuted}`}>
                Here is how we approach the privacy of your information, and how you can protect yourself from fraud.
              </p>

              <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-white">Our Security Commitments :</p>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {commitments.map((c) => {
                  const Icon = c.icon;
                  return (
                    <div key={c.t} className="animate-bob-hover rounded-[calc(var(--radius-default)*2)] border border-white/10 bg-[var(--color-surface)] p-4 text-center">
                      <span className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-default)] bg-[var(--color-primary)]/15 text-[var(--color-link)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <p className="mt-2.5 text-xs font-semibold text-white">{c.t}</p>
                    </div>
                  );
                })}
              </div>
            </FadeIn>

            <div className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-[460px] pb-8 pr-6">
                <FadeIn direction="right">
                  <div className="slanted-media relative overflow-hidden rounded-[calc(var(--radius-default)*5)] border border-white/10 bg-gradient-to-br from-[#23203d] via-[#1a1929] to-[#131318] p-8 shadow-2xl">
                    <h3 className={`${display} text-xl font-semibold text-white`}>How we handle your information</h3>
                    <div className="mt-5 space-y-3">
                      {commitments.map((c) => (
                        <div key={c.t} className="rounded-[calc(var(--radius-default)*2)] border border-white/5 bg-black/25 p-3">
                          <p className="text-sm font-semibold text-white">{c.t}</p>
                          <p className={`mt-1 text-xs ${textMuted}`}>{c.d}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeIn>

                {/* Floating Fraud Protection Checklist card (bottom-left) */}
                <FadeIn direction="up" delay={180} className="mt-6 lg:mt-0 lg:pt-4">
                  <div className="animate-bob-hover rounded-[calc(var(--radius-default)*3)] border border-white/15 bg-[#1b1b23]/95 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.7)] backdrop-blur">
                    <div className="flex items-center justify-between">
                      <span className={`${display} text-sm font-semibold text-white`}>Staying Safe From Fraud</span>
                      <ShieldCheck className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                    </div>
                    <ul className="mt-3 space-y-2">
                      {fraudTips.map((t) => (
                        <li key={t} className="flex items-start gap-2.5 text-xs text-[var(--color-text)]">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeIn>

                {/* Floating vertical badges along right edge */}
                <FadeIn direction="fade" slow delay={350} className="absolute right-0 top-8 z-10 flex flex-col gap-3">
                  {[ShieldCheck, Lock, FileCheck2].map((Icon, idx) => (
                    <span
                      key={idx}
                      className="animate-bob-hover inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#8c80ff] to-[var(--color-primary)] text-white shadow-[0_8px_20px_rgba(118,105,254,0.55)]"
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  ))}
                </FadeIn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className={sectionPad}>
        <div className={container}>
          <div className="relative overflow-hidden rounded-[calc(var(--radius-default)*5)] border border-[var(--color-primary)]/35 bg-gradient-to-b from-[var(--color-surface-elevated)] to-[var(--color-surface)] px-6 py-14 text-center md:px-16 md:py-20">
            <div aria-hidden="true" className="absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-[var(--color-primary)]/25 blur-[70px]" />
            <FadeIn direction="up" className="relative">
              <h2 className={h2}>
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
