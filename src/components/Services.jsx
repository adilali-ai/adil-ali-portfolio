import Reveal from "./Reveal";

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Fast, conversion-focused corporate websites and landing pages engineered with Next.js, semantic SEO, and refined responsive design.",
    deliverables: [
      "Custom Next.js & React builds",
      "Technical SEO & Core Web Vitals",
      "Editorial & corporate UI systems",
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
    title: "SaaS Building",
    description:
      "Full-stack web applications built for scale — from MVP architecture and authentication to Stripe billing and client dashboards.",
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
    title: "AI Video Creation",
    description:
      "Studio-quality AI brand films, product explainers, and multilingual video assets that scale your message without production bottlenecks.",
    deliverables: [
      "AI presenter & voice synthesis",
      "Multilingual localization (EN/AR)",
      "Product & ad creative pipelines",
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
    title: "Workflow Automation",
    description:
      "Reliable automation systems connecting your CRM, email, billing, and AI agents so your team reclaims dozens of hours every week.",
    deliverables: [
      "n8n, Make & Zapier orchestration",
      "AI lead qualification & routing",
      "CRM, Slack & invoicing sync",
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
              Focused Capabilities for Modern Businesses
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Four specialized disciplines designed to launch products faster, elevate
              brand authority, and automate repetitive operations.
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
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
