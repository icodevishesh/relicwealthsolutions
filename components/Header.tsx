"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/site";
import { btnPrimary, container, focus } from "@/lib/ui";

const navLinks = [{ href: "/", label: "Home" }, ...site.nav];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = (href: string) =>
    `rounded-[var(--radius-default)] px-3 py-2 font-[family-name:var(--font-heading)] text-sm font-medium uppercase tracking-[0.6px] transition-colors duration-[300ms] ease-in-out ${
      pathname === href ? "text-[var(--color-primary)]" : "text-white/90 hover:text-[var(--color-link)]"
    } ${focus}`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[var(--color-bg)]/90 backdrop-blur-md">
      <div className={`${container} flex h-16 items-center justify-between lg:h-[90px]`}>
        <Link href="/" className={`inline-flex items-center rounded-[var(--radius-default)] ${focus}`}>
          <Image
            src="/rws-white.png"
            alt="Relic Wealth Solutions Pvt. Ltd."
            width={150}
            height={50}
            priority
            className="h-11 w-auto lg:h-12"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-4 lg:flex">
          {navLinks.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined} className={linkClass(n.href)}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link href="/contact" className={btnPrimary}>
            Contact Us
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-default)] border border-white/15 text-white lg:hidden ${focus}`}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={`${open ? "block" : "hidden"} border-t border-white/5 bg-[var(--color-bg)] lg:hidden`}
      >
        <ul className={`${container} flex flex-col gap-1 py-4`}>
          {navLinks.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={pathname === n.href ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`block min-h-11 ${linkClass(n.href)}`}
              >
                {n.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link href="/contact" onClick={() => setOpen(false)} className={`${btnPrimary} w-full`}>
              Contact Us
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
