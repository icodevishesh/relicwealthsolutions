import Link from "next/link";
import {
  ArrowUpRight, Briefcase, Car, FileLock2, GraduationCap, Headset, House, Landmark,
  ListChecks, MonitorSmartphone, Network, Store, Wallet, type LucideIcon,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import Newsletter from "@/components/Newsletter";
import PlatformAnalytics from "@/components/home/PlatformAnalytics";
import HeroTitle from "@/components/home/HeroTitle";
import { HeroVisual, PartnerVisual, PlatformVisual, TrackerPhone } from "@/components/home/HomeVisuals";
import { platforms, services, testimonials } from "@/lib/site";
import { btnPrimary, btnSecondary, container, display, eyebrow, focus, h2, sectionY, textMuted } from "@/lib/ui";

const serviceIcons: Record<string, LucideIcon> = {
  "personal-loans": Wallet,
  "business-loan": Briefcase,
  "education-loan": GraduationCap,
  "vehicle-loan": Car,
  "home-loans": House,
  "loan-against-property": Landmark,
  "msme-loans": Store,
};

// Grid order and stagger follow the reference: the first row reveals right to
// left, then the second row, then the "view more" cell from the other side.
// Delays are half the reference's (0–1400ms) so the grid never feels slow.
const featured: { slug: string; delay: number }[] = [
  { slug: "home-loans", delay: 300 },
  { slug: "loan-against-property", delay: 150 },
  { slug: "vehicle-loan", delay: 0 },
  { slug: "personal-loans", delay: 600 },
  { slug: "business-loan", delay: 450 },
];

const categoryStrip = [
  { label: "Home Loan", Icon: House },
  { label: "Loan Against Property", Icon: Landmark },
  { label: "Car Loan", Icon: Car },
  { label: "Personal Loan", Icon: Wallet },
  { label: "Business Loan", Icon: Briefcase },
  { label: "Education Loan", Icon: GraduationCap },
  { label: "MSME Loan", Icon: Store },
];

const journeyFeatures = [
  { t: "Clear guidance", d: "Options, costs and documents explained in plain language.", Icon: ListChecks },
  { t: "Support at every step", d: "Our team follows up from documents to disbursal.", Icon: Headset },
  { t: "Secure handling", d: "Your documents go only to the lenders handling your file.", Icon: FileLock2 },
];

export default function HomePage() {
  const bySlug = new Map(services.map((s) => [s.slug, s]));

  return (
    <>
      {/* 1 · HERO — sits under the transparent header, like the reference */}
      <section className="home-hero relative -mt-[var(--header-h)] overflow-hidden pt-[var(--header-h)]">
        <div className={`${container} grid items-center gap-10 pb-10 pt-4 sm:pb-16 sm:pt-8 lg:min-h-[min(600px,calc(100svh-var(--header-h)))] lg:grid-cols-2 lg:gap-8 lg:pb-16 lg:pt-6`}>
          <div>
            <HeroTitle />
            <p className={`mt-5 max-w-xl text-base sm:mt-6 sm:text-lg ${textMuted}`}>
              Home, property, car, personal and business loans from leading banks and NBFCs. We compare your options, prepare your
              documents and stay with you from application to disbursal.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link href="/contact" className={`${btnPrimary} w-full sm:w-auto`}>Apply for a loan</Link>
              <Link href="/emi-calculator" className={`${btnSecondary} w-full sm:w-auto`}>Check your EMI</Link>
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* 2 · CATEGORY STRIP — stands in for the reference's logo slider */}
      <section aria-label="Loan categories" className="relative z-[1] bg-[var(--color-bg)] pb-4 pt-2">
        <div className={`${container} marquee overflow-hidden`}>
          <ul className="marquee-track flex w-max items-center gap-4">
            {[...categoryStrip, ...categoryStrip].map(({ label, Icon }, i) => (
              <li
                key={`${label}-${i}`}
                data-duplicate={i >= categoryStrip.length ? "" : undefined}
                aria-hidden={i >= categoryStrip.length ? true : undefined}
                className="flex shrink-0 items-center gap-3 rounded-full border border-white/10 px-5 py-3 text-[var(--color-secondary)] transition-colors duration-300 hover:border-[var(--color-primary)]/50 hover:text-white"
              >
                <Icon className="h-5 w-5 text-[var(--color-link)]" strokeWidth={1.75} aria-hidden="true" />
                <span className={`${display} whitespace-nowrap text-sm font-semibold uppercase tracking-[1px]`}>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3 · TRACK EVERY STEP — phone left, copy + three features right */}
      <section className={sectionY}>
        <div className={`${container} grid items-center gap-10 sm:gap-14 lg:grid-cols-2`}>
          <TrackerPhone />
          <div>
            <p className={eyebrow}>Your loan journey</p>
            <h2 className={`${h2} mt-4`}>Every step of your loan, clear and on track</h2>
            <p className={`mt-5 max-w-xl text-lg ${textMuted}`}>
              From the first conversation to the day funds reach you, every application is tracked in our loan management platform,
              so you always know what happens next and what is needed from you.
            </p>
            <div className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-3">
              {journeyFeatures.map(({ t, d, Icon }) => (
                <div key={t} className="animate-bob-hover">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary)]/15 text-[var(--color-link)] ring-1 ring-inset ring-[var(--color-primary)]/35">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className={`${display} mt-4 text-lg font-semibold text-white`}>{t}</h3>
                  <p className={`mt-2 text-base ${textMuted}`}>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4 · CHANNEL PARTNERS — copy left, layered collage right */}
      <section id="partners" className={`scroll-mt-24 ${sectionY}`}>
        <div className={`${container} grid items-center gap-10 sm:gap-14 lg:grid-cols-2`}>
          <div>
            <p className={eyebrow}>Channel partners</p>
            <h2 className={`${h2} mt-4`}>Grow with us as a Relic Wealth channel partner</h2>
            <p className={`mt-5 max-w-xl text-lg ${textMuted}`}>
              Connect clients who need a loan and we take it from there: lender matching, documentation and follow-up. Track every
              referral, its loan stage and your payout in our CRM platforms.
            </p>
            <div className="mt-9">
              <Link href="/contact" className={btnPrimary}>Become a partner</Link>
            </div>
          </div>
          <PartnerVisual />
        </div>
      </section>

      {/* 5 · OUR LOANS — 3×2 grid with halftone on the right */}
      <section className={`relative overflow-hidden ${sectionY}`}>
        <div aria-hidden="true" className="dot-field pointer-events-none absolute inset-y-0 right-0 w-1/3" />
        <div className={`${container} relative`}>
          <SectionHeading
            align="center"
            eyebrow="Our loans"
            title="A loan for every stage of life and business"
            lead="Choose the loan that fits your goal. We help you compare lenders, understand the costs and apply with the right documents."
          />
          <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {featured.map(({ slug, delay }) => {
              const s = bySlug.get(slug as (typeof services)[number]["slug"]);
              return s ? <ServiceCard key={slug} service={s} icon={serviceIcons[slug]} direction="left" delay={delay} /> : null;
            })}
            <FadeIn direction="right" delay={700} className="h-full">
              <div className="flex h-full flex-col justify-center p-6 text-center md:p-7">
                <p className={`text-base ${textMuted}`}>
                  We also arrange education loans and MSME loans. Explore all {services.length} loan services and what each one involves.
                </p>
                <div className="mt-6 flex justify-center">
                  <Link href="/services" className={btnPrimary}>View all loans</Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 6 · TESTIMONIALS */}
      <section className={`overflow-x-clip ${sectionY}`}>
        <div className={container}>
          <SectionHeading align="center" eyebrow="Testimonials" title="What our clients say" className="mb-8 sm:mb-12" />
          <TestimonialsCarousel items={[...testimonials]} />
        </div>
      </section>

      {/* 7 · PLATFORMS — copy + platform tiles left, product collage right */}
      <section id="platforms" className={`scroll-mt-24 overflow-hidden ${sectionY}`}>
        <div className={`${container} grid items-center gap-10 sm:gap-14 lg:grid-cols-2`}>
          <div>
            <p className={eyebrow}>Our platforms</p>
            <h2 className={`${h2} mt-4`}>Two CRM platforms behind every loan</h2>
            <p className={`mt-5 max-w-xl text-lg ${textMuted}`}>
              Our team and channel partners manage leads, documents, lender matching and disbursals on our own platforms, so no
              application slips through the cracks.
            </p>
            <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-white">Sign in to :</p>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {platforms.map((p, i) => {
                const Icon = i === 0 ? MonitorSmartphone : Network;
                return (
                  <li key={p.href}>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex h-full flex-col rounded-[calc(var(--radius-default)*3)] border border-white/10 bg-[var(--color-surface)] p-5 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-[var(--color-primary)]/60 ${focus}`}
                    >
                      <span className="flex items-center justify-between">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-primary)]/15 text-[var(--color-link)] transition-colors duration-300 group-hover:bg-[#8176FF] group-hover:text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <ArrowUpRight className="h-5 w-5 text-[var(--color-secondary)] transition-colors group-hover:text-white" aria-hidden="true" />
                      </span>
                      <span className={`${display} mt-4 text-lg font-semibold text-white`}>{p.name}</span>
                      <span className="text-sm text-[var(--color-link)]">{p.host}</span>
                      <span className={`mt-2 text-sm ${textMuted}`}>{p.summary}</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <PlatformVisual />
        </div>
      </section>

      {/* 7b · ANALYTICS — four charts + channel KPI cards (restored) */}
      <PlatformAnalytics />

      {/* 8 · NEWSLETTER */}
      <Newsletter />
    </>
  );
}
