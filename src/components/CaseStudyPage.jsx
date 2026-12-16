import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Reveal from "./Reveal";
import { caseStudies } from "@/data/caseStudies";
import { siteUrl } from "@/lib/seo";

export default function CaseStudyPage({ study }) {
  const pageUrl = `${siteUrl}/case-studies/${study.slug}/`;
  const related = caseStudies.filter((item) => item.slug !== study.slug).slice(0, 3);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: study.title,
        description: study.description,
        url: pageUrl,
        datePublished: study.date,
        dateModified: study.date,
        author: { "@id": `${siteUrl}/#adil-ali` },
        publisher: { "@id": `${siteUrl}/#adil-ali` },
        image: `${siteUrl}/opengraph-image`,
        mainEntityOfPage: pageUrl,
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Adil Ali Portfolio", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Case Studies", item: `${siteUrl}/case-studies/` },
          { "@type": "ListItem", position: 3, name: study.title, item: pageUrl },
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
        <article className="bg-bg py-16 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Case Study · {study.category}
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink break-words sm:text-5xl">
                {study.title}
              </h1>
              <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{study.intro}</p>
              {study.project?.toLowerCase().includes("own") && (
                <p className="mt-4 inline-block rounded-lg border border-gold/30 bg-gold/10 px-3 py-2 text-xs font-semibold text-ink">
                  Own project — portfolio case study, not client work.
                </p>
              )}
              {study.externalLink && (
                <p className="mt-4">
                  <a href={study.externalLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold">
                    {study.externalLinkLabel || "View the actual content"} ↗
                  </a>
                </p>
              )}
            </Reveal>

            <section className="mt-12">
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">The Challenge</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{study.challenge}</p>
            </section>

            <section className="mt-12">
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">What Was Built</h2>
              <ul className="mt-5 space-y-3">
                {study.solution.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-12">
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Tools Used</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {study.tools.map((tool) => (
                  <span key={tool} className="rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-muted">
                    {tool}
                  </span>
                ))}
              </div>
            </section>

            <section className="mt-12">
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Results</h2>
              <ul className="mt-5 space-y-3">
                {study.results.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-14 rounded-2xl border border-line bg-surface p-7">
              <h2 className="text-xl font-semibold text-ink">Want something like this?</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Explore{" "}
                <Link href={`/${study.serviceSlug}/`} className="font-semibold text-gold">
                  {study.serviceName}
                </Link>{" "}
                or start with a{" "}
                <Link href="/free-ai-website-audit/" className="font-semibold text-gold">
                  free AI website audit
                </Link>
                . Email{" "}
                <a href="mailto:adilpst2020@gmail.com" className="font-semibold text-gold">
                  adilpst2020@gmail.com
                </a>
                .
              </p>
            </section>

            <section className="mt-14">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">More Case Studies</h2>
              <div className="mt-6 space-y-4">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/case-studies/${item.slug}/`}
                    className="block rounded-2xl border border-line bg-surface p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold"
                  >
                    <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{item.description}</p>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
