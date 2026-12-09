import Reveal from "./Reveal";
import { certificates } from "@/data/certificates";

function AwardIcon() {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="9" r="5.5" />
      <path d="M8.8 13.5L7 21l5-2.6L17 21l-1.8-7.5" />
      <path d="M9.8 9l1.6 1.6L14.6 7.4" />
    </svg>
  );
}

export default function Certificates() {
  return (
    <section id="certificates" className="scroll-mt-20 bg-bg-soft py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Certificates
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink break-words sm:text-4xl">
              Google Professional Certificates
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Nine Google credentials earned by Adil Ali on Coursera — in AI,
              prompting, Python automation, data analytics, digital marketing,
              project management, and cybersecurity. Every certificate links to
              its public verification page.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate, index) => (
            <Reveal key={certificate.name} delay={(index % 3) * 70}>
              <article className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold hover:shadow-[0_14px_34px_rgba(201,162,39,0.18),0_14px_34px_rgba(0,0,0,0.4)]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-ink transition-colors duration-300 group-hover:bg-gold group-hover:text-navy-deep">
                    <AwardIcon />
                  </div>
                  <span className="text-xs font-semibold tracking-widest text-gold">
                    {certificate.date}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold leading-snug text-ink">
                  {certificate.name}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-muted">
                  {certificate.type} · {certificate.issuer}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {certificate.detail}
                </p>

                <a
                  href={certificate.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-1.5 border-t border-line pt-4 text-sm font-semibold text-gold transition-colors duration-300 hover:text-gold-soft"
                  aria-label={`Verify ${certificate.name} certificate`}
                >
                  Verify credential
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
