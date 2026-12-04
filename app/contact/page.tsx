import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";
import { container, focus, h3 } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Send an enquiry and we will respond using your preferred contact method.",
};

export default function ContactPage() {
  const link = `rounded-sm underline underline-offset-4 ${focus}`;
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Start a conversation"
        lead="Tell us a little about what you would like to discuss. We'll respond using the contact method you choose."
      />
      <section className="py-12 md:py-20">
        <div className={`${container} grid gap-10 lg:grid-cols-12`}>
          <aside className="lg:col-span-5">
            <FadeIn>
              <h2 className={h3}>What happens next</h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-[#52615A]">
                <li>You send your enquiry using the form.</li>
                <li>Our team reviews it and gets in touch.</li>
                <li>We discuss your priorities and explain the options.</li>
              </ol>
              {(site.email || site.phone || site.address) && (
                <>
                  <h2 className={`${h3} mt-10`}>Other ways to reach us</h2>
                  <ul className="mt-4 space-y-2 text-base text-[#52615A]">
                    {site.email && <li><a className={link} href={`mailto:${site.email}`}>{site.email}</a></li>}
                    {site.phone && <li><a className={link} href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>}
                    {site.address && <li>{site.address}</li>}
                  </ul>
                </>
              )}
            </FadeIn>
          </aside>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
