import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import PageHeader from "@/components/PageHeader";
import TeamCarousel from "@/components/TeamCarousel";
import { btnPrimary, cardHover, container, h2, h3, serif } from "@/lib/ui";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Relic Wealth Solutions is a team of dedicated financial experts helping you navigate your financial journey with clarity and confidence.",
};

const values = [
  {
    t: "Clarity first",
    d: "We explain services, costs and risks in plain language so you can decide with confidence.",
  },
  {
    t: "Personalised plans",
    d: "No one-size-fits-all solutions. We understand your situation and goals before suggesting a path.",
  },
  {
    t: "A relationship, not a transaction",
    d: "We stay available for your questions long after the first conversation.",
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
      <section className="py-12 md:py-24">
        <div className={`${container} grid items-center gap-10 lg:grid-cols-12`}>
          <FadeIn className="order-2 lg:order-1 lg:col-span-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#173F35]">Our mission</p>
            <h2 className={`${h2} mt-4`}>We&apos;re here to help you secure a brighter financial future.</h2>
            <p className="mt-5 text-[#52615A]">
              That&apos;s the experience we aim to provide — a feeling of confidence and clarity as you plan your
              financial future. We don&apos;t believe in one-size-fits-all solutions, because your dreams and goals
              are unique.
            </p>
            <p className="mt-4 text-[#52615A]">
              We take the time to understand your personal situation, goals and risk preferences, designing a
              customised strategy that&apos;s right for you.
            </p>
            <div className="mt-8">
              <Link href="/contact" className={btnPrimary}>Start a conversation</Link>
            </div>
          </FadeIn>

          <div aria-hidden="true" className="order-1 lg:order-2 lg:col-span-6">
            <Image
              src="/undraw_financial-data_lbci.svg"
              alt=""
              width={800}
              height={595}
              className="mx-auto h-auto w-full max-w-md lg:max-w-lg"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#E8EEE7] py-12 md:py-24">
        <div className={container}>
          <FadeIn>
            <h2 className={`${h2} max-w-2xl`}>What guides our work.</h2>
          </FadeIn>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <li key={v.t} className={`rounded-xl border border-transparent bg-white p-6 md:p-8 ${cardHover}`}>
                <FadeIn delay={i * 100}>
                  <h3 className={h3}>{v.t}</h3>
                  <p className="mt-3 text-base text-[#52615A]">{v.d}</p>
                </FadeIn>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Team */}
      <section className="py-12 md:py-24">
        <div className={container}>
          <FadeIn className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#173F35]">Our team</p>
            <h2 className={`${h2} mt-4`}>Unlocking the future of finance.</h2>
            <p className="mt-4 text-[#52615A]">Customised financial planning: your goals, our priority.</p>
          </FadeIn>
          <TeamCarousel members={team} />
        </div>
      </section>

      {/* Closing */}
      <section className="pb-12 md:pb-24">
        <div className={container}>
          <div className="rounded-[20px] bg-[#173F35] px-6 py-12 text-center md:px-16 md:py-20">
            <FadeIn>
              <h2 className={`${serif} text-[32px] leading-10 font-medium text-[#F7F6F2] md:text-[44px] md:leading-[52px]`}>
                Let&apos;s plan your next step together.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[#E8EEE7]">
                Tell us what you would like to discuss. We&apos;ll use your details to respond to your enquiry.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-6 text-base font-semibold text-[#173F35] transition-colors hover:bg-[#E8EEE7]"
              >
                Request a conversation
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
