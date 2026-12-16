import Reveal from "./Reveal";

const steps = [
  {
    step: "01",
    title: "Discovery & Scope",
    description:
      "We align on your business, audience, platforms and goals in a short brief.",
  },
  {
    step: "02",
    title: "Content Plan & Script",
    description:
      "Topics, hooks and scripts planned in advance, so every video has a clear purpose before production.",
  },
  {
    step: "03",
    title: "Production",
    description:
      "AI scenes, voiceover, captions and editing — checked for pronunciation, caption sync and format before delivery.",
  },
  {
    step: "04",
    title: "Publish & Report",
    description:
      "Posting on agreed platforms and a simple report of what was published and how it performed.",
  },
];

export default function Process() {
  return (
    <section id="process" className="scroll-mt-20 bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Process
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink break-words sm:text-4xl">
              A Calm, Predictable Delivery Model
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              A simple, honest workflow — clear scope, checked quality, and
              reporting you can verify.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => (
            <Reveal key={item.step} delay={index * 70}>
              <div className="h-full rounded-2xl border border-line bg-surface-2 p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold hover:shadow-[0_12px_28px_rgba(201,162,39,0.15),0_12px_28px_rgba(0,0,0,0.35)]">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gold text-xs font-semibold tracking-wider text-navy-deep">
                  {item.step}
                </span>
                <h3 className="mt-5 text-base font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
