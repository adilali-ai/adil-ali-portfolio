export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#F8F7F3] pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Content */}
        <div className="lg:col-span-7">
          <div className="animate-hero-fade">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0F2040]/12 bg-white px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#0F2040]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C9A227]" />
              Based in Pakistan · Working with Clients Worldwide
            </span>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.12] tracking-tight text-[#0F2040] sm:text-5xl lg:text-[54px]">
              Digital Products, AI Video &amp; Automation Built for Global Scale.
            </h1>

            {/* Gold line grows under heading */}
            <div className="mt-5 h-[2.5px] w-28 overflow-hidden rounded-full bg-[#0F2040]/10">
              <div className="animate-gold-line h-full w-full bg-[#C9A227]" />
            </div>
          </div>

          <p className="animate-hero-fade-delay mt-6 max-w-xl text-base leading-relaxed text-[#526077] sm:text-lg">
            I&apos;m <strong className="font-semibold text-[#0F2040]">Adil Ali</strong> — a Web
            Developer &amp; SaaS Builder, AI Video Creator, and Automation Specialist partnering
            with founders and teams across the USA, UK, UAE, and Europe to ship high-trust
            software and intelligent workflows.
          </p>

          <div className="animate-hero-fade-delay-2 mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-lg bg-[#0F2040] px-6 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#193362]"
            >
              View Selected Work
            </a>
            <a
              href="https://wa.me/923475141026"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#0F2040]/18 bg-white px-6 py-3.5 text-sm font-medium text-[#0F2040] transition-colors duration-300 hover:border-[#C9A227] hover:bg-[#F2F3F5]"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Right Executive Summary Card */}
        <div className="animate-hero-fade-delay-2 lg:col-span-5">
          <div className="rounded-2xl border border-[#0F2040]/10 bg-white p-7 shadow-[0_18px_50px_rgba(15,32,64,0.06)]">
            <div className="flex items-center justify-between border-b border-[#0F2040]/8 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A227]">
                  Core Disciplines
                </p>
                <p className="mt-1 text-lg font-semibold text-[#0F2040]">
                  End-to-End Execution
                </p>
              </div>
              <span className="rounded-md bg-[#F2F3F5] px-2.5 py-1 text-xs font-medium text-[#0F2040]">
                Available Q4
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {[
                {
                  title: "Web & SaaS Engineering",
                  desc: "Next.js platforms, Stripe billing, dashboards, and scalable APIs.",
                },
                {
                  title: "AI Video Production",
                  desc: "Executive explainers, localized campaigns, and studio-grade AI media.",
                },
                {
                  title: "Business Automation",
                  desc: "n8n, Make, and AI agents eliminating repetitive manual operations.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#0F2040]/6 bg-[#F8F7F3] p-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#C9A227]" />
                    <h2 className="text-sm font-semibold text-[#0F2040]">{item.title}</h2>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#526077]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#0F2040]/8 pt-4 text-xs text-[#526077]">
              <span>Direct Response</span>
              <a
                href="mailto:adilpst2020@gmail.com"
                className="font-medium text-[#0F2040] transition-colors duration-300 hover:text-[#C9A227]"
              >
                adilpst2020@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
