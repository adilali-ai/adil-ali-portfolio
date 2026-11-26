"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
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
          ? "bg-white/95 backdrop-blur-md shadow-[0_6px_28px_rgba(15,32,64,0.08)] border-b border-[#0F2040]/8"
          : "bg-[#F8F7F3]/90 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-3 text-[#0F2040] focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F2040] text-sm font-semibold tracking-wider text-white transition-colors duration-300 group-hover:bg-[#162E59]">
            AA
          </span>
          <div className="flex flex-col">
            <span className="text-base font-semibold tracking-tight text-[#0F2040]">
              Adil Ali
            </span>
            <span className="text-[11px] font-medium tracking-wide text-[#526077]">
              Web · SaaS · AI · Automation
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-[#0F2040]/80 transition-colors duration-300 hover:text-[#0F2040]"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#C9A227] transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-lg bg-[#0F2040] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#193362] md:inline-flex"
          >
            Start a Project
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0F2040]/12 bg-white text-[#0F2040] transition-colors duration-200 hover:border-[#C9A227] md:hidden"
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
        <div className="border-t border-[#0F2040]/8 bg-white px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md py-2 text-sm font-medium text-[#0F2040]/85 transition-colors duration-200 hover:text-[#C9A227]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#0F2040] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#193362]"
            >
              Start a Project
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
