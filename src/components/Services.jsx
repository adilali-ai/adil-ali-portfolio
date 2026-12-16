import Link from "next/link";
import Reveal from "./Reveal";

const services = [
  {
    number: "01",
    href: "/ai-video-creation-services/",
    title: "AI Video Production & Promotional Videos",
    description:
      "AI promotional, educational and explainer videos with script, moving AI scenes, voiceover and captions — in English or Urdu.",
    deliverables: [
      "Promotional and product videos",
      "Educational and explainer videos",
      "English & Urdu AI voiceovers",
    ],
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="5" width="14" height="14" rx="2.5" />
        <path d="M17 10l4-2.5v9L17 14" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "02",
    href: "/ai-video-creation-services/",
    title: "YouTube Shorts, Reels & Social Media Management",
    description:
      "Monthly short-form content for YouTube Shorts, Instagram/Facebook Reels and TikTok, with posting, captions and a simple monthly report.",
    deliverables: [
      "Shorts & Reels production",
      "Posting on up to 2 platforms",
      "Captions, hashtags & monthly report",
    ],
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="7" y="3" width="10" height="18" rx="2.5" />
        <path d="M11 17.5h2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "03",
    href: "/ai-website-development-pakistan/",
    title: "Portfolio & Business Websites",
    description:
      "Fast, responsive, search-friendly websites and landing pages with Next.js, technical SEO, GEO/AEO structure and structured data.",
    deliverables: [
      "Custom Next.js & React websites",
      "SEO, GEO, AEO & Core Web Vitals",
      "Responsive, conversion-focused design",
    ],
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path d="M3 9h18M8 14h4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "04",
    href: "/ai-automation-services/",
    title: "AI Workflow & Business Automation",
    description:
      "Practical automation systems connecting ChatGPT, CRM, email, spreadsheets and notifications to reduce repetitive manual work.",
    deliverables: [
      "n8n & Make workflow automation",
      "AI lead handling & routing",
      "CRM, email & notification sync",
    ],
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="18" cy="6" r="2.5" />
        <circle cx="12" cy="18" r="2.5" />
        <path d="M8.5 6h7M7.2 8.2l3.6 7.6M16.8 8.2l-3.6 7.6" strokeLinecap="round" />
      </svg>
    ),
  },
];

/**
 * Starting packages provisionally approved by Adil Ali on
 * 16 December 2026. Final quotation is always confirmed with
 * the client before work starts.
 */
const packages = [
  {
    name: "International — Pilot",
    price: "Starting from $149",
    detail: "3 Shorts/Reels to test the format before a monthly plan.",
  },
  {
    name: "International — Starter",
    price: "Starting from $299/month",
    detail: "8 Shorts/Reels per month with script, voice and captions.",
  },
  {
    name: "International — Growth",
    price: "Starting from $449/month",
    detail: "12 Shorts/Reels per month plus posting on 2 platforms.",
  },
  {
    name: "International — Pro",
    price: "Starting from $699/month",
    detail: "20 Shorts/Reels per month plus social media management.",
  },
  {
    name: "Pakistan — Pilot",
    price: "Starting from PKR 12,000",
    detail: "4 Reels to test the format before a monthly plan.",
  },
  {
    name: "Pakistan — Starter",
    price: "Starting from PKR 25,000/month",
    detail: "8 Reels + 8 posts per month for Facebook, Instagram and TikTok.",
  },
  {
    name: "Pakistan — Growth",
    price: "Starting from PKR 40,000/month",
    detail: "12 Reels + 12 posts per month plus posting and reporting.",
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-bg-soft py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Services
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink break-words sm:text-4xl">
              AI Video, Shorts, Social Media, Websites &amp; Automation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Adil Ali is available for remote projects from Pakistan —
              AI video production and short-form content first, with websites
              and automation where they support the same goal.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.number} delay={index * 70}>
              <article className="group h-full rounded-2xl border border-line bg-surface p-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold hover:shadow-[0_14px_34px_rgba(201,162,39,0.18),0_14px_34px_rgba(0,0,0,0.4)]">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-2 text-ink transition-colors duration-300 group-hover:bg-gold group-hover:text-navy-deep">
                    {service.icon}
                  </div>
                  <span className="text-xs font-semibold tracking-widest text-gold">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs font-medium text-ink/80"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={service.href}
                  className="mt-5 inline-block text-sm font-semibold text-gold transition-colors duration-300 hover:text-gold-soft"
                >
                  View service →
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-14">
            <h3 className="text-2xl font-semibold tracking-tight text-ink">
              Starting Packages
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Starting prices for short-form video and social media packages.
              The final quotation depends on scope and is confirmed before any
              work starts — no hidden charges.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {packages.map((item) => (
                <article
                  key={item.name}
                  className="h-full rounded-2xl border border-line bg-surface p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold"
                >
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                    {item.name}
                  </p>
                  <p className="mt-2 text-lg font-semibold text-ink">
                    {item.price}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </article>
              ))}
              <article className="flex h-full flex-col justify-between rounded-2xl border border-gold bg-surface p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                    Custom Project
                  </p>
                  <p className="mt-2 text-lg font-semibold text-ink">
                    Websites &amp; automation quoted per project
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    Share your goal and timeline for a clear, fixed quotation.
                  </p>
                </div>
                <Link
                  href="/#contact"
                  className="mt-5 inline-block text-sm font-semibold text-gold transition-colors duration-300 hover:text-gold-soft"
                >
                  Ask for a quotation →
                </Link>
              </article>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
