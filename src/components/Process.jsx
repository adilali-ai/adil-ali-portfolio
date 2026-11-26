import Reveal from "./Reveal";

const steps = [
  {
    step: "01",
    title: "Discovery & Scope",
    description:
      "We align on business goals, target users, technical constraints, and success metrics in a focused 30-minute brief.",
  },
  {
    step: "02",
    title: "Architecture & Design",
    description:
      "Clear wireframes, system architecture, and milestone timelines before a single line of production code is written.",
  },
  {
    step: "03",
    title: "Build & Automation",
    description:
      "Iterative weekly builds with transparent progress updates, clean codebases, and thorough QA across devices.",
  },
  {
    step: "04",
    title: "Launch & Scale",
    description:
      "Smooth deployment, documentation, team handoff, and optional ongoing optimization as your business grows.",
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A227]">
              Process
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2040] sm:text-4xl">
              A Calm, Predictable Delivery Model
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#526077]">
              Designed for international founders and teams who value clarity, speed,
              and zero guesswork.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => (
            <Reveal key={item.step} delay={index * 70}>
              <div className="h-full rounded-2xl border border-[#0F2040]/10 bg-[#F8F7F3] p-6">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F2040] text-xs font-semibold tracking-wider text-[#C9A227]">
                  {item.step}
                </span>
                <h3 className="mt-5 text-base font-semibold text-[#0F2040]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#526077]">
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
