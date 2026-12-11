import Link from "next/link";
import Reveal from "./Reveal";

export default function AuditCta() {
  return (
    <section className="bg-surface-2 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="rounded-3xl border border-gold bg-surface p-8 text-center sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Free AI Website Audit
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-ink break-words sm:text-4xl">
              Is Your Website Losing Customers?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted">
              Send me your website and get a free personal review of its speed,
              Google SEO, AI search readiness and conversion basics — with the
              fixes that matter most. No charge, no obligation.
            </p>
            <Link
              href="/free-ai-website-audit/"
              className="mt-8 inline-block rounded-xl bg-gold px-8 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-gold-soft"
            >
              Get My Free Audit
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
