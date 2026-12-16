import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Reveal from "./Reveal";
import { articles } from "@/data/articles";
import { siteUrl } from "@/lib/seo";

export default function ArticlePage({ article }) {
  const pageUrl = `${siteUrl}/blog/${article.slug}/`;
  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 3);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: article.title,
        description: article.description,
        url: pageUrl,
        datePublished: article.date,
        dateModified: article.date,
        author: { "@id": `${siteUrl}/#adil-ali` },
        publisher: { "@id": `${siteUrl}/#adil-ali` },
        image: `${siteUrl}/opengraph-image`,
        mainEntityOfPage: pageUrl,
        inLanguage: "en",
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: article.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Adil Ali Portfolio", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog/` },
          { "@type": "ListItem", position: 3, name: article.title, item: pageUrl },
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
                {article.category} · {article.readingTime} · By Adil Ali
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink break-words sm:text-5xl">
                {article.title}
              </h1>
              <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
                {article.intro}
              </p>
            </Reveal>

            {article.sections.map((section) => (
              <section key={section.heading} className="mt-12">
                <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="mt-4 text-base leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
                {section.list ? (
                  <ul className="mt-5 space-y-3">
                    {section.list.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            <section className="mt-14 rounded-2xl border border-line bg-surface p-7">
              <h2 className="text-xl font-semibold text-ink">Need help with this?</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Adil Ali offers{" "}
                <Link href={`/${article.serviceSlug}/`} className="font-semibold text-gold">
                  {article.serviceName}
                </Link>{" "}
                available for remote projects in Pakistan and worldwide. Email{" "}
                <a href="mailto:adilpst2020@gmail.com" className="font-semibold text-gold">
                  adilpst2020@gmail.com
                </a>{" "}
                or use the{" "}
                <Link href="/#contact" className="font-semibold text-gold">
                  contact form
                </Link>
                .
              </p>
            </section>

            <section className="mt-14">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">
                Frequently Asked Questions
              </h2>
              <div className="mt-6 space-y-5">
                {article.faqs.map((faq) => (
                  <div key={faq.question} className="rounded-2xl border border-line bg-surface-2 p-6">
                    <h3 className="text-lg font-semibold text-ink">{faq.question}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-14">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">More Articles</h2>
              <div className="mt-6 space-y-4">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}/`}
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
