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
    <section id="services" className="bg-[#F2F3F5] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A227]">
              Services
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2040] sm:text-4xl">
              Focused Capabilities for Modern Businesses
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#526077]">
              Four specialized disciplines designed to launch products faster, elevate
              brand authority, and automate repetitive operations.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.number} delay={index * 70}>
              <article className="group h-full rounded-2xl border border-[#0F2040]/10 bg-white p-7 transition-all duration-300 ease-out hover:-translate-y-[2px] hover:border-[#C9A227] hover:shadow-[0_14px_34px_rgba(15,32,64,0.08)]">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8F7F3] text-[#0F2040] transition-colors duration-300 group-hover:bg-[#0F2040] group-hover:text-[#C9A227]">
                    {service.icon}
                  </div>
                  <span className="text-xs font-semibold tracking-widest text-[#C9A227]">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold text-[#0F2040]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#526077]">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#0F2040]/8 pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs font-medium text-[#0F2040]/80"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C9A227]" />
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
