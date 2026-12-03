import Reveal from "./Reveal";

const pillars = [
  {
    label: "Global Collaboration",
    detail: "Async-friendly communication aligned with US, UK, and UAE time zones.",
  },
  {
    label: "Commercial Focus",
    detail: "Every interface, video, and workflow is engineered around measurable ROI.",
  },
  {
    label: "Single Point of Ownership",
    detail: "Strategy, design, full-stack engineering, and automation under one roof.",
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                About Adil Ali
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink break-words sm:text-4xl">
                Built on Precision, Reliability, and Modern Craft.
              </h2>
              <div className="mt-5 h-[2px] w-16 bg-gold" />
            </div>

            <div className="min-w-0 space-y-5 text-base leading-relaxed text-muted lg:col-span-7">
              <p>
                Based in Pakistan and partnering with international founders, agencies, and
                growing enterprises worldwide, I bridge the gap between clean software
                engineering, persuasive AI media, and operational automation.
              </p>
              <p>
                Whether you need a corporate web presence that converts enterprise buyers,
                a multi-tenant SaaS product ready for recurring revenue, studio-grade AI
                video campaigns, or hands-free backend workflows, I deliver calm,
                predictable execution from architecture to launch.
              </p>

              <div className="grid gap-4 pt-4 sm:grid-cols-3">
                {pillars.map((pillar) => (
                  <div
                    key={pillar.label}
                    className="rounded-xl border border-line bg-surface-2 p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold"
                  >
                    <h3 className="text-sm font-semibold text-ink">
                      {pillar.label}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
