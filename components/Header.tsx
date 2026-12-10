"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, ExternalLink, Menu, X } from "lucide-react";
import { platforms, services } from "@/lib/site";
import { btnPrimary, container, focus } from "@/lib/ui";

type NavItem = { href: string; label: string; external?: boolean; note?: string };
type NavEntry = NavItem | { label: string; items: NavItem[] };

const loanItems: NavItem[] = [
  ...services.map((s) => ({ href: `/services#${s.slug}`, label: s.title })),
  { href: "/services", label: "All loan services" },
];

const platformItems: NavItem[] = platforms.map((p) => ({
  href: p.href,
  label: p.name,
  note: p.host,
  external: true,
}));

const navEntries: NavEntry[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { label: "Loans", items: loanItems },
  { href: "/emi-calculator", label: "EMI Calculator" },
  { label: "Platforms", items: platformItems },
  { href: "/contact", label: "Contact" },
];

const isGroup = (e: NavEntry): e is { label: string; items: NavItem[] } => "items" in e;

function ItemLink({
  item,
  className,
  onNavigate,
  tabIndex,
}: {
  item: NavItem;
  className: string;
  onNavigate?: () => void;
  tabIndex?: number;
}) {
  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onNavigate} tabIndex={tabIndex}>
        <span className="flex items-center justify-between gap-3">
          <span>
            {item.label}
            {item.note && <span className="block text-xs normal-case tracking-normal text-[var(--color-secondary)]">{item.note}</span>}
          </span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
        </span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={item.href} className={className} onClick={onNavigate} tabIndex={tabIndex}>
      {item.label}
    </Link>
  );
}

function Dropdown({ label, items, active, linkBase }: { label: string; items: NavItem[]; active: boolean; linkBase: string }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className={`${linkBase} inline-flex items-center gap-1 ${active ? "text-[var(--color-primary)]" : "text-white/90 hover:text-[var(--color-link)]"}`}
      >
        {label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div
        id={menuId}
        className={`absolute left-0 top-full z-50 pt-2 transition-[opacity,transform] duration-200 ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <ul className="min-w-[220px] rounded-[var(--radius-default)] bg-[#1C1B1B] py-3 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.8)] ring-1 ring-white/10">
          {items.map((item) => (
            <li key={item.href}>
              <ItemLink
                item={item}
                onNavigate={() => setOpen(false)}
                className={`block px-5 py-2 text-sm text-[#F4F4F4] transition-colors duration-200 hover:bg-white/5 hover:text-[var(--color-link)] ${focus}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    // The open menu overlays the page; stop the page scrolling underneath it.
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    // Close if the viewport grows to the desktop layout, where the panel is hidden.
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = prevOverflow;
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const linkBase = `whitespace-nowrap rounded-[var(--radius-default)] px-2 py-2 font-[family-name:var(--font-heading)] text-[13px] font-medium uppercase tracking-[0.4px] transition-colors duration-[300ms] ease-in-out xl:px-3.5 xl:text-sm xl:tracking-[0.6px] ${focus}`;
  const linkClass = (href: string) =>
    `${linkBase} ${pathname === href ? "text-[var(--color-primary)]" : "text-white/90 hover:text-[var(--color-link)]"}`;

  // Transparent over the homepage hero, solid once the page scrolls or the menu opens.
  const transparent = isHome && !scrolled && !open;

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-300 ${
        transparent
          ? "border-b border-transparent bg-transparent"
          : "border-b border-white/5 bg-[var(--color-bg)]/90 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md"
      }`}
    >
      <div className={`${container} flex h-[var(--header-h)] items-center justify-between gap-4`}>
        <Link href="/" className={`inline-flex shrink-0 items-center rounded-[var(--radius-default)] ${focus}`}>
          <Image
            src="/rws-white.png"
            alt="Relic Wealth Solutions Pvt. Ltd."
            width={150}
            height={50}
            priority
            className="h-9 w-auto sm:h-11 lg:h-12"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center lg:flex">
          {navEntries.map((e) =>
            isGroup(e) ? (
              <Dropdown
                key={e.label}
                label={e.label}
                items={e.items}
                linkBase={linkBase}
                active={e.label === "Loans" && pathname === "/services"}
              />
            ) : (
              <Link key={e.href} href={e.href} aria-current={pathname === e.href ? "page" : undefined} className={linkClass(e.href)}>
                {e.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden shrink-0 lg:block">
          <Link href="/contact" className={btnPrimary}>
            Get Started
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-default)] border border-white/15 text-white transition-transform duration-200 active:scale-95 lg:hidden ${focus}`}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        aria-hidden={!open}
        className={`absolute inset-x-0 top-full grid overflow-hidden border-white/5 bg-[var(--color-bg)] transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          open ? "grid-rows-[1fr] border-t opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 max-h-[calc(100dvh-var(--header-h))] overflow-y-auto">
          <ul className={`${container} flex flex-col gap-1 py-4`}>
            {navEntries.map((e) =>
              isGroup(e) ? (
                <li key={e.label} className="pt-2">
                  <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-secondary)]">{e.label}</p>
                  <ul className="flex flex-col">
                    {e.items.map((item) => (
                      <li key={item.href}>
                        <ItemLink
                          item={item}
                          tabIndex={open ? 0 : -1}
                          onNavigate={() => setOpen(false)}
                          className={`block min-h-11 rounded-[var(--radius-default)] px-3 py-2.5 text-base text-white/90 hover:text-[var(--color-link)] ${focus}`}
                        />
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={e.href}>
                  <Link
                    href={e.href}
                    tabIndex={open ? 0 : -1}
                    aria-current={pathname === e.href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`block min-h-11 ${linkClass(e.href)}`}
                  >
                    {e.label}
                  </Link>
                </li>
              ),
            )}
            <li className="pt-3">
              <Link href="/contact" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className={`${btnPrimary} w-full`}>
                Get Started
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
