import type { Metadata } from "next";
import { Mail, Phone, MapPin, type LucideIcon } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import Newsletter from "@/components/Newsletter";
import { site } from "@/lib/site";
import { container, display, h2, linkClass, sectionPad, textMuted } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Send an enquiry and we will respond using your preferred contact method.",
};

function ContactRow({ icon: Icon, label, value, href }: { icon: LucideIcon; label: string; value: string; href?: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[calc(var(--radius-default)*2)] bg-[var(--color-primary)]/15 text-[var(--color-primary)] ring-1 ring-inset ring-[var(--color-primary)]/35">
        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <div>
        <p className="font-semibold text-[var(--color-accent)]">{label}</p>
        {href ? (
          <a href={href} className={`text-base ${linkClass}`}>{value}</a>
        ) : (
          <p className="text-base text-[var(--color-text)]">{value}</p>
        )}
      </div>
    </div>
  );
}

export default function ContactPage() {
  const hasDirect = site.email || site.phone || site.address;
  return (
    <>
      <PageHeader eyebrow="Contact" title="Start a conversation" />

      <section className={sectionPad}>
        <div className={`${container} grid gap-12 lg:grid-cols-12`}>
          <aside className="lg:col-span-5">
            <FadeIn>
              <h2 className={h2}>Get In Touch</h2>
              <p className={`mt-4 text-lg ${textMuted}`}>
                Tell us a little about what you would like to discuss. We&apos;ll respond using the contact method you choose.
              </p>

              <h3 className={`${display} mt-10 text-xl font-semibold text-white`}>What happens next</h3>
              <ol className={`mt-4 list-decimal space-y-2 pl-5 text-base ${textMuted}`}>
                <li>You send your enquiry using the form.</li>
                <li>Our team reviews it and gets in touch.</li>
                <li>We discuss your priorities and explain the options.</li>
              </ol>

              {hasDirect && (
                <>
                  <h3 className={`${display} mt-10 text-xl font-semibold text-white`}>Other ways to reach us</h3>
                  <div className="mt-5 space-y-5">
                    {site.email && <ContactRow icon={Mail} label="Email" value={site.email} href={`mailto:${site.email}`} />}
                    {site.phone && <ContactRow icon={Phone} label="Phone" value={site.phone} href={`tel:${site.phone.replace(/\s/g, "")}`} />}
                    {site.address && <ContactRow icon={MapPin} label="Address" value={site.address} />}
                  </div>
                </>
              )}
            </FadeIn>
          </aside>

          <div className="lg:col-span-7">
            <FadeIn delay={120}>
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
