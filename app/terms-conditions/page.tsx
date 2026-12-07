import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import PageHeader from "@/components/PageHeader";
import { btnPrimary, container, h3, sectionPad, textMuted } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Terms & conditions",
  description: "The terms on which Relic Wealth Solutions provides this website and its information.",
};

const sections = [
  {
    t: "Acceptance of terms",
    p: [
      "By accessing or using this website, you agree to these terms and conditions. If you do not agree, please do not use the website.",
    ],
  },
  {
    t: "Information only, not advice",
    p: [
      "The content on this website is provided for general information and is not financial, investment, tax or legal advice. Any decision you make is your own responsibility.",
      "Loan eligibility, interest rates, costs and terms vary by product and lender, and are subject to approval. We will explain the applicable terms before you proceed with any service.",
    ],
  },
  {
    t: "No guaranteed outcomes",
    p: [
      "Investments and credit products carry risk. Past performance is not an indication of future results, and we do not guarantee any particular outcome, approval or return.",
    ],
  },
  {
    t: "Use of the website",
    p: [
      "You agree to use this website lawfully and not to misuse it, attempt to disrupt it, or submit false or misleading information through our forms.",
    ],
  },
  {
    t: "Intellectual property",
    p: [
      "The content, branding and materials on this website belong to Relic Wealth Solutions Pvt. Ltd. unless stated otherwise, and may not be copied or reused without permission.",
    ],
  },
  {
    t: "Third-party links",
    p: [
      "This website may link to other websites we do not control. We are not responsible for their content, accuracy or practices.",
    ],
  },
  {
    t: "Limitation of liability",
    p: [
      "To the extent permitted by law, we are not liable for any loss arising from your use of, or reliance on, the information on this website.",
    ],
  },
  {
    t: "Changes to these terms",
    p: [
      "We may update these terms from time to time. Continued use of the website after changes are posted means you accept the updated terms.",
    ],
  },
];

export default function TermsConditionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Terms & conditions"
        title="Terms of using this website"
        lead="Please read these terms carefully. They govern your use of this website and the information it provides."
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
              Have a question about these terms? Get in touch.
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
