import { faqs } from "@/data/faqs";
import Reveal from "./Reveal";

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink break-words sm:text-4xl">
              About Adil Ali, AI Video, Social Media, Websites &amp; Automation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Direct answers about Adil Ali&apos;s services, projects, location, and
              how to start a remote project from Pakistan or anywhere in the world.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={(index % 2) * 70}>
              <article className="h-full rounded-2xl border border-line bg-surface-2 p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold sm:p-7">
                <h3 className="text-lg font-semibold leading-snug text-ink">
                  {faq.question}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {faq.answer}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
