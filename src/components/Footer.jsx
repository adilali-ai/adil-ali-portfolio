export default function Footer() {
  return (
    <footer className="bg-[#0F2040] py-12 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-8 border-b border-white/12 pb-10 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-sm font-semibold tracking-wider text-[#C9A227]">
                AA
              </span>
              <div>
                <p className="text-base font-semibold tracking-tight text-white">
                  Adil Ali
                </p>
                <p className="text-xs text-white/65">
                  Web Developer &amp; SaaS Builder · AI Video Creator · Automation Specialist
                </p>
              </div>
            </div>
          </div>

          <nav className="flex flex-wrap gap-6 text-sm text-white/75" aria-label="Footer">
            <a href="#about" className="transition-colors duration-300 hover:text-[#C9A227]">
              About
            </a>
            <a href="#services" className="transition-colors duration-300 hover:text-[#C9A227]">
              Services
            </a>
            <a href="#work" className="transition-colors duration-300 hover:text-[#C9A227]">
              Work
            </a>
            <a href="#process" className="transition-colors duration-300 hover:text-[#C9A227]">
              Process
            </a>
            <a href="#contact" className="transition-colors duration-300 hover:text-[#C9A227]">
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-4 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Adil Ali. Based in Pakistan · Serving Clients Worldwide.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="mailto:adilpst2020@gmail.com"
              className="transition-colors duration-300 hover:text-white"
            >
              adilpst2020@gmail.com
            </a>
            <a
              href="https://wa.me/923475141026"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-300 hover:text-[#C9A227]"
            >
              WhatsApp: +923475141026
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
