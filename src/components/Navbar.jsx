"use client";

import Link from "next/link";

import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Certificates", href: "/#certificates" },
  { label: "Process", href: "/#process" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ease-out ${
        scrolled
          ? "bg-surface/85 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)] border-b border-line"
          : "bg-bg/70 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl min-w-0 items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        {/* Brand Wordmark */}
        <Link
          href="/#top"
          className="group flex min-w-0 items-center gap-3 text-ink focus:outline-none"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold text-sm font-semibold tracking-wider text-navy-deep transition-colors duration-300 group-hover:bg-gold-soft">
            AA
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-base font-semibold tracking-tight text-ink">
              Adil Ali
            </span>
            <span className="hidden text-[11px] font-medium tracking-wide text-muted sm:block">
              Web · SaaS · AI · Automation
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex xl:gap-7" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-ink/80 transition-colors duration-300 hover:text-ink"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        {/* Theme toggle + CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Link
            href="/#contact"
            className="btn-anim hidden min-h-11 items-center rounded-lg bg-gold px-4 py-2.5 text-sm font-semibold text-navy-deep transition-colors duration-300 hover:bg-gold-soft lg:inline-flex"
          >
            Start a Project
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors duration-200 hover:border-gold lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-surface px-4 py-4 sm:px-6 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center rounded-md px-2 py-2 text-sm font-medium text-ink/85 transition-colors duration-200 hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="btn-anim mt-2 inline-flex min-h-11 items-center justify-center rounded-lg bg-gold px-4 py-2.5 text-sm font-semibold text-navy-deep transition-colors duration-300 hover:bg-gold-soft"
            >
              Start a Project
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
