import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Reveal from "./Reveal";
import AuditForm from "./AuditForm";
import { siteUrl } from "@/lib/seo";

const pageUrl = `${siteUrl}/free-ai-website-audit/`;

const checks = [
  {
    title: "Speed & Mobile Experience",
    text: "How fast your pages load on a phone, and whether visitors can call, book or order in one tap.",
  },
  {
    title: "Google SEO Basics",
    text: "Titles, descriptions, headings, sitemap and structured data — can Google find and understand your pages?",
  },
  {
    title: "AI Search Readiness (GEO/AEO)",
    text: "Whether ChatGPT, Perplexity and AI Overviews can read your site and recommend your business.",
  },
  {
    title: "Trust & Conversion",
    text: "Reviews, clear services, contact options and calls to action that turn visitors into customers.",
  },
  {
    title: "Content Gaps",
    text: "Missing pages and questions your customers ask that your website does not answer yet.",
  },
  {
    title: "Automation Opportunities",
    text: "Where AI chat, n8n workflows or automated follow-up could save you hours every week.",
  },
];

const faqs = [
  {
    question: "Is the AI website audit really free?",
    answer:
      "Yes. Adil Ali reviews your website and sends a short report with the most important fixes. There is no charge and no obligation to buy anything.",
  },
  {
    question: "What do I receive in the audit?",
    answer:
      "A clear list of what is working, what is costing you customers — speed, SEO, AI search readiness, trust signals — and the fixes that matter most, in priority order.",
  },
  {
    question: "I don't have a website yet. Can I still request an audit?",
    answer:
      "Yes. Write “no website yet” in the form and describe your business. You will receive advice on what your first website should include to bring customers.",
  },
  {
    question: "Who is the audit for?",
    answer:
      "Restaurants, clinics, salons, local services, coaches and small businesses anywhere in the world that want more calls, bookings and orders from their website.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Free AI Website Audit",
      serviceType: "Website audit",
      provider: { "@id": `${siteUrl}/#adil-ali` },
      areaServed: ["Pakistan", "United States", "United Kingdom", "United Arab Emirates", "Worldwide"],
      url: pageUrl,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Adil Ali Portfolio", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Free AI Website Audit", item: pageUrl },
      ],
    },
  ],
};

export default function FreeAuditPage() {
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
            <div className="grid gap-12 lg:grid-cols-2">
              <Reveal>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    Free for a limited number of businesses
                  </p>
                  <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink break-words sm:text-5xl">
                    Free AI Website Audit by Adil Ali
                  </h1>
                  <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
                    Is your website bringing customers — or quietly losing them?
                    Send me your website and I will personally review its speed,
                    Google SEO, AI search readiness and conversion basics, then
                    send you a short report with the fixes that matter most.
                    Free, honest, and no obligation.
                  </p>

                  <h2 className="mt-10 text-2xl font-semibold tracking-tight text-ink">
                    What I check
                  </h2>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {checks.map((check) => (
                      <div key={check.title} className="rounded-2xl border border-line bg-surface p-5">
                        <h3 className="text-base font-semibold text-ink">{check.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">{check.text}</p>
                      </div>
                    ))}
                  </div>

                  <h2 className="mt-10 text-2xl font-semibold tracking-tight text-ink">
                    How it works
                  </h2>
                  <ol className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
                    <li><strong className="text-ink">1.</strong> Send your website link using the form or WhatsApp.</li>
                    <li><strong className="text-ink">2.</strong> I review your site and prepare a short, clear report.</li>
                    <li><strong className="text-ink">3.</strong> You receive the report by email — fix it yourself or ask me to help.</li>
                  </ol>
                </div>
              </Reveal>

              <Reveal delay={90}>
                <AuditForm />
              </Reveal>
            </div>

            <section className="mt-16">
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Frequently Asked Questions
              </h2>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {faqs.map((faq) => (
                  <div key={faq.question} className="rounded-2xl border border-line bg-surface p-6">
                    <h3 className="text-lg font-semibold text-ink">{faq.question}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{faq.answer}</p>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-sm leading-relaxed text-muted">
                Want to see what a high-performing website looks like first? Read the{" "}
                <Link href="/blog/" className="font-semibold text-gold">blog</Link> or explore{" "}
                <Link href="/ai-website-development-pakistan/" className="font-semibold text-gold">
                  AI Website Development
                </Link>
                .
              </p>
            </section>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
