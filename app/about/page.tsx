import type { Metadata } from "next";
import Link from "next/link";
import { Eye, Target, HeartHandshake } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import FeatureItem from "@/components/FeatureItem";
import TeamCarousel from "@/components/TeamCarousel";
import Newsletter from "@/components/Newsletter";
import Placeholder from "@/components/Placeholder";
import { btnPrimary, container, display, eyebrow, h2, textMuted } from "@/lib/ui";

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
      <section className="relative overflow-hidden py-16 md:py-24">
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

          <FadeIn delay={120} className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div aria-hidden="true" className="absolute -right-6 -bottom-6 h-56 w-56 rounded-full bg-[#8075ff]/25 blur-[70px]" />
              <Placeholder className="aspect-[4/5] w-full" label="About image" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-white/5 bg-[#121214] py-16 md:py-24">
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
      <section className="py-16 md:py-24">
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
      <section className="pb-16 md:pb-24">
        <div className={container}>
          <div className="relative overflow-hidden rounded-[28px] border border-[#8075ff]/30 bg-gradient-to-b from-[#221f3a] to-[#17171c] px-6 py-14 text-center md:px-16 md:py-20">
            <div aria-hidden="true" className="absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-[#8075ff]/25 blur-[70px]" />
            <FadeIn className="relative">
              <h2 className={`${display} text-[30px] font-bold leading-tight text-white md:text-[42px]`}>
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
