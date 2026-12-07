import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import PageHeader from "@/components/PageHeader";
import { btnPrimary, container, h3, sectionPad, textMuted } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Relic Wealth Solutions collects, uses and protects the information you share with us.",
};

const sections = [
  {
    t: "Information we collect",
    p: [
      "When you submit an enquiry, we collect the details you provide — such as your name, email address, phone number and the message you send us. We only ask for the minimum information needed to respond to you.",
      "We may also collect basic technical information automatically, such as your browser type and pages visited, to keep the website secure and working well.",
    ],
  },
  {
    t: "How we use your information",
    p: [
      "We use your information to respond to your enquiry, provide the information or guidance you request, and keep a record of our communication with you.",
      "We do not sell your information. We never ask for sensitive details such as PAN, Aadhaar, account numbers, passwords or OTPs through this website.",
    ],
  },
  {
    t: "How we protect your information",
    p: [
      "This website is served over an encrypted (HTTPS) connection. Enquiry details are shared only with the people who need them to reply to you, and are kept no longer than necessary.",
    ],
  },
  {
    t: "Sharing your information",
    p: [
      "We may share your information with service providers who help us operate this website or respond to you, and where required by law. These parties are expected to protect your information and use it only for the agreed purpose.",
    ],
  },
  {
    t: "Your choices",
    p: [
      "You can ask us what information we hold about you, request a correction, or ask us to delete it, by contacting us using the details on this website.",
    ],
  },
  {
    t: "Changes to this policy",
    p: [
      "We may update this policy from time to time. Any changes will be posted on this page with a revised date.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy policy"
        title="Your privacy matters to us"
        lead="This policy explains what information we collect, how we use it, and the choices you have."
      />

      <section className={sectionPad}>
        <div className={`${container} max-w-3xl`}>
          <p className={`text-sm ${textMuted}`}>Last updated: {new Date().getFullYear()}</p>
          <div className="mt-8 space-y-10">
            {sections.map((s) => (
              <FadeIn key={s.t}>
                <h2 className={h3}>{s.t}</h2>
                {s.p.map((para, i) => (
                  <p key={i} className={`mt-3 text-base ${textMuted}`}>{para}</p>
                ))}
              </FadeIn>
            ))}
          </div>

          <FadeIn className="mt-12">
            <p className={`text-base ${textMuted}`}>
              Questions about this policy? We&apos;re happy to help.
            </p>
            <div className="mt-4">
              <Link href="/contact" className={btnPrimary}>Contact us</Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
