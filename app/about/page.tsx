import type { Metadata } from "next";
import Link from "next/link";
import { Eye, Target, HeartHandshake, ShieldCheck } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import FeatureItem from "@/components/FeatureItem";
import TeamCarousel from "@/components/TeamCarousel";
import Newsletter from "@/components/Newsletter";
import { btnPrimary, container, display, eyebrow, h2, sectionPad, textMuted } from "@/lib/ui";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Relic Wealth Solutions is a team of dedicated financial experts helping you navigate your financial journey with clarity and confidence.",
};

const values = [
  {
    t: "Clarity first",
    d: "We explain services, costs and risks in plain language so you can decide with confidence.",
    icon: Eye,
  },
  {
    t: "Personalised plans",
    d: "No one-size-fits-all solutions. We understand your situation and goals before suggesting a path.",
    icon: Target,
  },
  {
    t: "A relationship, not a transaction",
    d: "We stay available for your questions long after the first conversation.",
    icon: HeartHandshake,
  },
];

const team = [
  {
    name: "Harshul Gupta",
    role: "Founder & MD",
    image: "/harshul_gupta.avif",
    bio: "Leads Relic Wealth Solutions with a focus on transparent financial guidance, helping individuals and businesses make confident, well-informed credit and wealth decisions.",
  },
  {
    name: "Ashish Shukla",
    role: "Partner",
    image: "/ashish_shukla.avif",
    bio: "Partners with clients to structure tailored loan and financing strategies, bringing deep domain knowledge across India's lending landscape.",
  },
  {
    name: "Manisha Upadhyay",
    role: "Marketing Manager",
    image: "/manisha_upadhyay.avif",
    bio: "Shapes client outreach and communication at Relic Wealth Solutions, ensuring our services and financial guidance reach people clearly and authentically.",
  },
  {
    name: "Surbhi Barve",
    role: "HR & Admin",
    image: "/surbhi_barve.avif",
    bio: "Oversees people operations and day-to-day administration, keeping our team aligned, responsive, and focused on delivering dependable client care.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Welcome"
        title="Your trusted partner on the journey to financial independence."
        lead="Relic Wealth Solutions isn't just a name, it's a commitment. We are a team of dedicated financial experts focused on helping you overcome financial challenges and achieve your goals — your trusted guides through India's financial landscape."
      />

      {/* Mission */}
      <section className={`relative overflow-hidden ${sectionPad}`}>
        <div className={`${container} grid items-center gap-10 lg:grid-cols-12`}>
          <FadeIn className="order-2 lg:order-1 lg:col-span-6">
            <p className={eyebrow}>Our mission</p>
            <h2 className={`${h2} mt-4`}>We&apos;re here to help you secure a brighter financial future.</h2>
            <p className={`mt-5 text-lg ${textMuted}`}>
              That&apos;s the experience we aim to provide — a feeling of confidence and clarity as you plan your
              financial future. We don&apos;t believe in one-size-fits-all solutions, because your dreams and goals
              are unique.
            </p>
            <p className={`mt-4 text-lg ${textMuted}`}>
              We take the time to understand your personal situation, goals and risk preferences, designing a
              customised strategy that&apos;s right for you.
            </p>
            <div className="mt-8">
              <Link href="/contact" className={btnPrimary}>Start a conversation</Link>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={120} className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto max-w-[440px] pb-6 pr-6">
              {/* Offset purple backdrop block matching new-design/about-us.png */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-0 h-[85%] w-[85%] rounded-[calc(var(--radius-default)*5)] bg-gradient-to-br from-[#8c80ff] to-[var(--color-primary)] opacity-85"
              />
              <div className="slanted-media relative rounded-[calc(var(--radius-default)*5)] border border-white/15 bg-gradient-to-br from-[#23203d] via-[#1a1929] to-[#131318] p-8 shadow-2xl">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary)]/20 text-[var(--color-accent)]">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className={`${display} mt-6 text-3xl font-bold text-white`}>30+ Years</p>
                <p className={`mt-2 text-base ${textMuted}`}>
                  Combined experience guiding individuals, families, and businesses across India&apos;s lending and wealth landscape.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                  <div>
                    <p className={`${display} text-xl font-bold text-[var(--color-link)]`}>7+</p>
                    <p className="text-xs uppercase tracking-wider text-[var(--color-secondary)]">Loan Solutions</p>
                  </div>
                  <div>
                    <p className={`${display} text-xl font-bold text-[var(--color-accent)]`}>100%</p>
                    <p className="text-xs uppercase tracking-wider text-[var(--color-secondary)]">Plain-Language Clarity</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section className={`border-y border-white/5 bg-[var(--color-surface-alt)] ${sectionPad}`}>
        <div className={container}>
          <SectionHeading align="center" title="What guides our work." className="mb-12" />
          <div className="grid gap-10 md:grid-cols-3">
            {values.map((v, i) => (
              <FadeIn key={v.t} delay={i * 100}>
                <FeatureItem icon={v.icon} title={v.t} description={v.d} align="center" />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={sectionPad}>
        <div className={container}>
          <SectionHeading
            align="center"
            eyebrow="Our team"
            title="Unlocking the future of finance."
            lead="Customised financial planning: your goals, our priority."
          />
          <TeamCarousel members={team} />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="pb-16 md:pb-[var(--section-spacing)]">
        <div className={container}>
          <div className="relative overflow-hidden rounded-[calc(var(--radius-default)*5)] border border-[var(--color-primary)]/35 bg-gradient-to-b from-[var(--color-surface-elevated)] to-[var(--color-surface)] px-6 py-14 text-center md:px-16 md:py-20">
            <div aria-hidden="true" className="absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-[var(--color-primary)]/25 blur-[70px]" />
            <FadeIn className="relative">
              <h2 className={h2}>
                Let&apos;s plan your next step together.
              </h2>
              <p className={`mx-auto mt-4 max-w-xl text-lg ${textMuted}`}>
                Tell us what you would like to discuss. We&apos;ll use your details to respond to your enquiry.
              </p>
              <div className="mt-8 flex justify-center">
                <Link href="/contact" className={btnPrimary}>Request a conversation</Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
