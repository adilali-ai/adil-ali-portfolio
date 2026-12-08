import Link from "next/link";
import Reveal from "./Reveal";

const services = [
  {
    number: "01",
    href: "/ai-website-development-pakistan/",
    title: "AI Website Development with Next.js",
    description:
      "Fast, responsive, search-friendly AI websites and landing pages engineered with Next.js, React, technical SEO, GEO, AEO, and structured data.",
    deliverables: [
      "Custom Next.js & React websites",
      "SEO, GEO, AEO & Core Web Vitals",
      "Responsive UI & conversion-focused design",
    ],
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path d="M3 9h18M8 14h4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "02",
    href: "/nextjs-saas-development/",
    title: "SaaS Development & Stripe Billing",
    description:
      "Full-stack SaaS products and web applications, from MVP architecture and authentication to Stripe subscriptions, APIs, and client dashboards.",
    deliverables: [
      "Multi-tenant SaaS architecture",
      "Stripe subscriptions & webhooks",
      "Role-based dashboards & APIs",
    ],
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 7l8-4 8 4-8 4-8-4z" strokeLinejoin="round" />
        <path d="M4 12l8 4 8-4M4 17l8 4 8-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "03",
    href: "/ai-video-creation-services/",
    title: "AI Video Creation & Voiceovers",
    description:
      "AI promotional, educational, and social videos created with Google Flow, ElevenLabs voiceovers, prompt engineering, and CapCut editing.",
    deliverables: [
      "Google Flow AI video generation",
      "ElevenLabs AI voiceovers",
      "CapCut editing & social video formats",
    ],
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="5" width="14" height="14" rx="2.5" />
        <path d="M17 10l4-2.5v9L17 14" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "04",
    href: "/ai-automation-services/",
    title: "AI Workflow & Business Automation",
    description:
      "Practical automation systems connecting ChatGPT, CRM, email, spreadsheets, billing, and AI agents to reduce repetitive manual work.",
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
              AI Website, SaaS, Video & Automation Services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Hire Adil Ali for Next.js websites, SaaS development, AI video creation,
              ChatGPT workflows, and business automation — remotely from Pakistan.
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
      </div>
    </section>
  );
}
