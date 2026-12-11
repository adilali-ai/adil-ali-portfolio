import Link from "next/link";
import Reveal from "./Reveal";

export default function Footer() {
  return (
    <footer className="scroll-mt-20 bg-navy-deep py-12 text-white">
      <Reveal>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-10 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold text-sm font-semibold tracking-wider text-navy-deep">
                AA
              </span>
              <div className="min-w-0">
                <p className="text-base font-semibold tracking-tight text-white">
                  Adil Ali
                </p>
                <p className="text-xs break-words text-white/65">
                  AI Creator · Next.js Developer · SaaS Builder · Automation Specialist
                </p>
              </div>
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75" aria-label="Footer">
            <Link href="/#about" className="inline-flex min-h-11 items-center py-2 transition-colors duration-300 hover:text-gold">
              About
            </Link>
            <Link href="/#skills" className="inline-flex min-h-11 items-center py-2 transition-colors duration-300 hover:text-gold">
              Skills
            </Link>
            <Link href="/#services" className="inline-flex min-h-11 items-center py-2 transition-colors duration-300 hover:text-gold">
              Services
            </Link>
            <Link href="/#work" className="inline-flex min-h-11 items-center py-2 transition-colors duration-300 hover:text-gold">
              Work
            </Link>
            <Link href="/#process" className="inline-flex min-h-11 items-center py-2 transition-colors duration-300 hover:text-gold">
              Process
            </Link>
            <Link href="/#testimonials" className="inline-flex min-h-11 items-center py-2 transition-colors duration-300 hover:text-gold">
              Testimonials
            </Link>
            <Link href="/#faq" className="inline-flex min-h-11 items-center py-2 transition-colors duration-300 hover:text-gold">
              FAQ
            </Link>
            <Link href="/blog/" className="inline-flex min-h-11 items-center py-2 transition-colors duration-300 hover:text-gold">
              Blog
            </Link>
            <Link href="/case-studies/" className="inline-flex min-h-11 items-center py-2 transition-colors duration-300 hover:text-gold">
              Case Studies
            </Link>
            <Link href="/free-ai-website-audit/" className="inline-flex min-h-11 items-center py-2 transition-colors duration-300 hover:text-gold">
              Free AI Website Audit
            </Link>
            <Link href="/#contact" className="inline-flex min-h-11 items-center py-2 transition-colors duration-300 hover:text-gold">
              Contact
            </Link>
          </nav>
        </div>

        <nav className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75" aria-label="Services">
          <Link href="/ai-website-development-pakistan/" className="inline-flex min-h-11 items-center py-2 transition-colors duration-300 hover:text-gold">
            AI Website Development in Pakistan
          </Link>
          <Link href="/nextjs-saas-development/" className="inline-flex min-h-11 items-center py-2 transition-colors duration-300 hover:text-gold">
            Next.js SaaS Development
          </Link>
          <Link href="/ai-video-creation-services/" className="inline-flex min-h-11 items-center py-2 transition-colors duration-300 hover:text-gold">
            AI Video Creation Services
          </Link>
          <Link href="/ai-automation-services/" className="inline-flex min-h-11 items-center py-2 transition-colors duration-300 hover:text-gold">
            AI Automation Services
          </Link>
        </nav>

        <div className="mt-8 flex flex-col gap-4 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p className="break-words">© 2026 Adil Ali. AI Creator in Mansehra, Pakistan · Serving Clients Worldwide.</p>
          <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="mailto:adilpst2020@gmail.com"
              className="inline-flex min-h-11 items-center break-all transition-colors duration-300 hover:text-white"
            >
              adilpst2020@gmail.com
            </a>
            <a
              href="https://wa.me/923475141026"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center transition-colors duration-300 hover:text-gold"
            >
              WhatsApp: +923475141026
            </a>
            <a
              href="https://www.linkedin.com/in/adil-ali-81408044a/"
              target="_blank"
              rel="me noopener noreferrer"
              className="inline-flex min-h-11 items-center transition-colors duration-300 hover:text-gold"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/adilali-ai"
              target="_blank"
              rel="me noopener noreferrer"
              className="inline-flex min-h-11 items-center transition-colors duration-300 hover:text-gold"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
      </Reveal>
    </footer>
  );
}
