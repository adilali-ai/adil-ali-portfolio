import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Reveal from "./Reveal";
import { servicePages } from "@/data/services";
import { siteUrl } from "@/lib/seo";

export default function ServicePage({ service }) {
  const pageUrl = `${siteUrl}/${service.slug}/`;
  const related = servicePages.filter((item) => item.slug !== service.slug);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: service.title,
        description: service.description,
        url: pageUrl,
        serviceType: service.name,
        provider: { "@id": `${siteUrl}/#adil-ali` },
        areaServed: ["Pakistan", "United States", "United Kingdom", "Canada", "Australia", "Worldwide"],
        audience: { "@type": "Audience", audienceType: "Founders and businesses" },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Adil Ali Portfolio", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: service.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <main className="flex-1">
        <section className="bg-bg py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                {service.name} · Pakistan · Worldwide
              </p>
              <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-ink break-words sm:text-5xl">
                {service.h1}
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
                {service.intro}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/#contact"
                  className="btn-anim inline-flex min-h-11 items-center rounded-lg bg-gold px-5 py-3 text-sm font-semibold text-navy-deep transition-colors duration-300 hover:bg-gold-soft"
                >
                  Start a Project
                </Link>
                <a
                  href="https://wa.me/923475141026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-lg border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors duration-300 hover:border-gold"
                >
                  WhatsApp Adil Ali
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tools used">
                {service.tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink/80"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="bg-bg-soft py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2">
            <Reveal>
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                What You Get
              </h2>
              <ul className="mt-6 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={70}>
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Who This Is For
              </h2>
              <ul className="mt-6 space-y-3">
                {service.useCases.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Frequently Asked Questions
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink break-words sm:text-4xl">
                {service.title} — Questions &amp; Answers
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {service.faqs.map((faq, index) => (
                <Reveal key={faq.question} delay={(index % 2) * 70}>
                  <article className="h-full rounded-2xl border border-line bg-surface-2 p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold sm:p-7">
                    <h3 className="text-lg font-semibold leading-snug text-ink">
                      {faq.question}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{faq.answer}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-bg py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                More Services by Adil Ali
              </h2>
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/${item.slug}/`}
                    className="rounded-2xl border border-line bg-surface p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold"
                  >
                    <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                    <span className="mt-4 inline-block text-sm font-semibold text-gold">
                      View service →
                    </span>
                  </Link>
                ))}
              </div>
              <p className="mt-10 text-sm leading-relaxed text-muted">
                Ready to start? Email{" "}
                <a href="mailto:adilpst2020@gmail.com" className="font-semibold text-gold">
                  adilpst2020@gmail.com
                </a>{" "}
                or use the{" "}
                <Link href="/#contact" className="font-semibold text-gold">
                  contact form
                </Link>
                . Adil Ali works remotely from Mansehra, Pakistan, and is available for projects worldwide.
              </p>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
