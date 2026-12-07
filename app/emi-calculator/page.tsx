import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import PageHeader from "@/components/PageHeader";
import EmiCalculator from "@/components/EmiCalculator";
import { btnPrimary, container, sectionPad, textMuted } from "@/lib/ui";

export const metadata: Metadata = {
  title: "EMI calculator",
  description: "Estimate your monthly EMI, total interest and total payment for a loan.",
};

export default function EmiPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tools"
        title="EMI calculator"
        lead="Adjust the loan amount, interest rate and tenure to see an estimate of your monthly instalment."
      />
      <section className={sectionPad}>
        <div className={container}>
          <EmiCalculator />
          <FadeIn className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <p className={`text-base ${textMuted}`}>Want to talk through your numbers?</p>
            <Link href="/contact" className={btnPrimary}>Request a conversation</Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
