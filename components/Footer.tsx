import Image from "next/image";
import Link from "next/link";
import { platforms, site } from "@/lib/site";
import { container, display, focus } from "@/lib/ui";

const otherPages = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/emi-calculator", label: "EMI calculator" },
  { href: "/contact", label: "Contact" },
];

const quickLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-conditions", label: "Terms & Conditions" },
  { href: "/testimonials", label: "Testimonials" },
];

const socialClass = `inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-[var(--color-secondary)] transition-colors duration-[300ms] ease-in-out hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white ${focus}`;

export default function Footer() {
  const linkClass = `inline-block py-1.5 rounded-[var(--radius-default)] text-[var(--color-secondary)] underline-offset-4 transition-colors duration-[300ms] ease-in-out hover:text-[var(--color-link)] hover:underline ${focus}`;
  const heading = `${display} text-base font-semibold text-[var(--color-primary)]`;
  return (
    <footer className="border-t border-white/5 bg-[var(--color-bg)] text-[var(--color-secondary)]">
      <div className={`${container} grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:py-14 md:grid-cols-[1.6fr_1fr_1fr_1.1fr]`}>
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className={`inline-flex rounded-[var(--radius-default)] ${focus}`}>
            <Image
              src="/rws-white.png"
              alt="Relic Wealth Solutions Pvt. Ltd."
              width={168}
              height={56}
              className="h-14 w-auto"
            />
          </Link>
          <p className="mt-5 max-w-xs text-base">
            Home, property, car, personal and business loans from banks and NBFCs, with guidance at every step.
          </p>
          <ul className="mt-5 space-y-2 text-base">
            {site.email && <li><a className={linkClass} href={`mailto:${site.email}`}>{site.email}</a></li>}
            {site.phone && <li><a className={linkClass} href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>}
            {site.address && <li>{site.address}</li>}
          </ul>
        </div>

        <nav aria-label="Other pages">
          <p className={heading}>Other Pages</p>
          <ul className="mt-3 space-y-1">
            {otherPages.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={linkClass}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Quick links">
          <p className={heading}>Quick Links</p>
          <ul className="mt-3 space-y-1">
            {platforms.map((p) => (
              <li key={p.href}>
                <a href={p.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {p.name} login<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
            {quickLinks.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={linkClass}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 md:col-span-1">
          <p className={heading}>Social Media</p>
          <p className="mt-4 text-base">
            Questions about a loan? <Link className={linkClass.replace("inline-block py-1.5 ", "")} href="/contact">Send us an enquiry</Link> or follow us for updates.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/harshul-a-gupta-260a90aa/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={socialClass}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/relicwealthsolutions/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={socialClass}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className={`${container} flex flex-col gap-3 py-6 text-sm leading-[22px] text-[var(--color-secondary)] sm:flex-row sm:items-center sm:justify-between`}>
          <p>© {new Date().getFullYear()} RELIC WEALTH SOLUTIONS Pvt. Ltd. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:justify-end">
            <Link href="/privacy-policy" className={linkClass}>Privacy Policy</Link>
            <Link href="/terms-conditions" className={linkClass}>Terms &amp; Conditions</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
