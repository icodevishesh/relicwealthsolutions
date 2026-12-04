import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import ServicesCarousel from "@/components/ServicesCarousel";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import { services, testimonials } from "@/lib/site";
import { btnOnDark, btnPrimary, btnSecondary, cardHover, container, h2, h3, roboto, serif } from "@/lib/ui";

const steps = [
  { t: "Share your priorities", d: "Tell us what you want to achieve and what is on your mind." },
  { t: "Understand the options", d: "We explain the services, costs and risks in plain language." },
  { t: "Choose your next step", d: "Decide what suits you, at a pace that feels right." },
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
        {/* Decorative grid pattern background */}
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10" />

        <div className={`${container} grid items-center gap-10 py-14 md:py-24 lg:grid-cols-12`}>
          <FadeIn className="lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#173F35]">Relic Wealth Solutions</p>
            <h1 className={`${serif} mt-4 text-[40px] leading-[46px] font-medium text-[#172B25] md:text-[64px] md:leading-[70px]`}>
              Your financial goals. A clearer way, <span className={`text-[#172B25] font-medium ${roboto}`}>forward.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-[#52615A] md:text-xl md:leading-[30px]">
              Welcome to Relic Wealth Solutions!  With extensive experience in India's financial sector, we offer expert advice and solutions to help you reach your financial goals.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className={btnPrimary}>Request a conversation</Link>
              <Link href="/services" className={btnSecondary}>Explore services</Link>
            </div>
          </FadeIn>

          <div aria-hidden="true" className="lg:col-span-5">
            <Image
              src="/homepage.svg"
              alt=""
              width={960}
              height={439}
              priority
              unoptimized
              className="mx-auto h-auto w-full max-w-md lg:max-w-none"
            />
          </div>
        </div>
      </section>

      {/* Key highlights strip */}
      <section className="border-y border-[#D7DED7] bg-white">
        <div className={`${container} grid gap-4 py-6 md:grid-cols-3 md:gap-8`}>
          {[
            {
              t: "30+ Years Experience",
              d: "Decades of expertise across India's financial sector.",
            },
            {
              t: "Continuous Progress",
              d: "Ongoing guidance tailored as your financial goals evolve.",
            },
            {
              t: "Collaborative Financial Planning",
              d: "Working alongside you to build a clear, practical path forward.",
            },
          ].map((x, i) => (
            <FadeIn key={x.t} delay={i * 100} className="rounded-lg p-2">
              <p className="text-lg font-semibold text-[#172B25]">{x.t}</p>
              <p className="mt-1 text-base text-[#52615A]">{x.d}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-12 md:py-24">
        <div className={container}>
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <FadeIn className="lg:col-span-7">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#173F35]">Our Services</p>
              <h2 className={`${h2} mt-4 max-w-2xl`}>Find a starting point for your financial priorities.</h2>
              <p className="mt-4 max-w-2xl text-[#52615A]">Explore the services available and understand what each involves.</p>
            </FadeIn>
            <div aria-hidden="true" className="lg:col-span-5">
              <Image
                src="/undraw_finance_m6vw.svg"
                alt=""
                width={880}
                height={665}
                className="mx-auto h-auto w-full max-w-xs lg:max-w-sm"
              />
            </div>
          </div>
          <div className="mt-10">
            <ServicesCarousel items={[...services]} />
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="scroll-mt-24 bg-[#E8EEE7] py-12 md:py-24">
        <div className={container}>
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <FadeIn className="lg:col-span-7">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#173F35]">Our Mission</p>
              <h2 className={`${h2} mt-4 max-w-2xl`}>Start with what matters to you.</h2>
              <p className="mt-4 max-w-xl text-[#52615A]">
                A clear, unhurried process built around your priorities and long-term financial wellbeing.
              </p>
            </FadeIn>
            <div aria-hidden="true" className="lg:col-span-5">
              <Image
                src="/piggybank.svg"
                alt=""
                width={743}
                height={800}
                unoptimized
                className="mx-auto h-auto w-full max-w-[260px] lg:max-w-xs"
              />
            </div>
          </div>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.t} className={`rounded-xl border border-transparent bg-white p-6 md:p-8 ${cardHover}`}>
                <FadeIn delay={i * 100}>
                  <span className={`${serif} text-4xl text-[#A68A56]`} aria-hidden="true">{i + 1}</span>
                  <h3 className={`${h3} mt-3`}>{s.t}</h3>
                  <p className="mt-2 text-base text-[#52615A]">{s.d}</p>
                </FadeIn>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 md:py-24">
        <div className={container}>
          <FadeIn className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#173F35]">Testimonials</p>
            <h2 className={`${h2} mt-4`}>What clients say about working with us.</h2>
            <p className="mt-4 text-[#52615A]">Experiences shared by people who have spoken with us.</p>
          </FadeIn>
          <div className="mt-10">
            <TestimonialsCarousel items={[...testimonials]} />
          </div>
        </div>
      </section>

      {/* Security */}
      <section id="security" className="scroll-mt-24 bg-[#E8EEE7] py-12 md:py-24">
        <div className={container}>
          <FadeIn className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#173F35]">Security</p>
            <h2 className={`${h2} mt-4`}>Your trust, handled with care.</h2>
            <p className="mt-4 text-[#52615A]">
              Here is how we approach the privacy of your information, and how you can protect yourself from fraud.
            </p>
          </FadeIn>

          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <FadeIn>
              <h3 className={h3}>How we handle your information</h3>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {commitments.map((c) => (
                  <li key={c.t} className={`rounded-xl border border-transparent bg-white p-5 ${cardHover}`}>
                    <p className="font-semibold text-[#172B25]">{c.t}</p>
                    <p className="mt-2 text-base text-[#52615A]">{c.d}</p>
                  </li>
                ))}
              </ul>
            </FadeIn>
            <FadeIn delay={100}>
              <h3 className={h3}>Staying safe from fraud</h3>
              <ul className="mt-6 space-y-3">
                {fraudTips.map((t) => (
                  <li key={t} className={`flex gap-3 rounded-xl border border-transparent bg-white p-4 text-base ${cardHover}`}>
                    <span aria-hidden="true" className="mt-0.5 text-[#173F35]">✓</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="py-12 md:py-24">
        <div className={container}>
          <div className="rounded-[20px] bg-[#173F35] px-6 py-12 text-center md:px-16 md:py-20">
            <FadeIn>
              <h2 className={`${serif} text-[32px] leading-10 font-medium text-[#F7F6F2] md:text-[44px] md:leading-[52px]`}>
                Let&apos;s start with your priorities.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[#E8EEE7]">
                Tell us what you would like to discuss. We&apos;ll use your details to respond to your enquiry.
              </p>
              <Link href="/contact" className={`${btnOnDark} mt-8`}>Request a conversation</Link>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
