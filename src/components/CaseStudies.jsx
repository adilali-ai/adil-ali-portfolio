import Link from "next/link";
import Reveal from "./Reveal";
import { caseStudies } from "@/data/caseStudies";

export default function CaseStudies() {
  return (
    <section id="case-studies" className="scroll-mt-20 bg-surface-2 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Case Studies
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink break-words sm:text-4xl">
              Real Projects, Real Process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              How Adil Ali produces AI video and social content and builds
              websites — shown through his own genuine projects, with dated,
              verifiable numbers only.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {caseStudies.map((study, index) => (
            <Reveal key={study.slug} delay={(index % 2) * 70}>
              <article className="group h-full rounded-2xl border border-line bg-surface p-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                  {study.category}
                </p>
                <h3 className="mt-4 text-xl font-semibold leading-snug text-ink">
                  <Link href={`/case-studies/${study.slug}/`} className="transition-colors duration-300 hover:text-gold">
                    {study.title}
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{study.description}</p>
                <Link
                  href={`/case-studies/${study.slug}/`}
                  className="mt-5 inline-block text-sm font-semibold text-gold transition-colors duration-300 hover:text-gold-soft"
                >
                  Read case study →
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
