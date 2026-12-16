import Reveal from "./Reveal";

const pillars = [
  {
    label: "Global Collaboration",
    detail: "Async-friendly communication for remote projects across time zones.",
  },
  {
    label: "Practical Focus",
    detail: "Content and workflows planned around clear business goals, with honest reporting.",
  },
  {
    label: "Single Point of Ownership",
    detail: "Script, production, posting and reporting handled by one person.",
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
                AI Creator in Pakistan
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink break-words sm:text-4xl">
                About Adil Ali, AI Creator &amp; Digital Entrepreneur
              </h2>
              <div className="mt-5 h-[2px] w-16 bg-gold" />
            </div>

            <div className="min-w-0 space-y-5 text-base leading-relaxed text-muted lg:col-span-7">
              <p>
                Adil Ali is an AI creator and digital entrepreneur based in Mansehra,
                Khyber Pakhtunkhwa, Pakistan. He produces AI videos and short-form
                content, manages social media, and builds websites and workflow
                automation for founders, educators, creators, and businesses.
              </p>
              <p>
                His genuine projects include his own channels Toonimals, Ilm Nama and
                Chacha Markhor, plus AQUAINTEL AI, TaleemHub, and an Advanced ChatGPT
                Workflow educational video series. His core tools include Google Flow,
                ElevenLabs, CapCut, Remotion, Next.js, ChatGPT, n8n, and Make.
              </p>
              <p>
                Whether you need promotional AI videos, a monthly Shorts and Reels
                plan, social media management, a portfolio website, or automation for
                repetitive tasks, Adil is available for remote projects in Pakistan and
                worldwide.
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
