/**
 * Selected Work — Projects Data
 * ------------------------------------------------------------
 * To add a new project, simply append one object to the `projects` array below.
 *
 * Fields:
 * - id: Unique string slug
 * - title: Project title
 * - category: "Web Development" | "SaaS" | "AI Video" | "Automation"
 * - client: Client name or region (e.g., "FinTech Startup · USA")
 * - year: Year delivered
 * - summary: Concise 1–2 sentence description of the solution
 * - outcome: Key measurable result or deliverable highlight
 * - image: Path to preview image in /public/projects/ (or external URL)
 * - tags: Array of 2–4 technologies or capabilities used
 * - link: Live project URL (http…) — rendered as "View live project ↗" —
 *   or "#contact" for NDA / private work — rendered on the card as an
 *   explicit "Discuss a similar project →" anchor to #contact, never a
 *   dead link. Do not put "#" or an empty link here: every card renders
 *   its link visibly in SelectedWork.jsx.
 */

export const projects = [
  {
    id: "meridian-analytics-saas",
    title: "Meridian Revenue Intelligence SaaS",
    category: "SaaS",
    client: "B2B SaaS · United States",
    year: "2026",
    summary:
      "Multi-tenant subscription analytics platform with Stripe billing, role-based access control, and real-time cohort forecasting.",
    outcome: "42% faster executive reporting",
    image: "/projects/meridian-saas.svg",
    tags: ["Next.js", "PostgreSQL", "Stripe", "Tailwind CSS"],
    link: "#contact",
  },
  {
    id: "kensington-wealth-web",
    title: "Kensington Advisory Corporate Web",
    category: "Web Development",
    client: "Wealth Advisory · United Kingdom",
    year: "2026",
    summary:
      "High-trust editorial corporate website engineered for sub-second load times, structured SEO, and private client consultation booking.",
    outcome: "3.1x qualified inbound inquiries",
    image: "/projects/kensington-web.svg",
    tags: ["Next.js", "App Router", "SEO", "Motion"],
    link: "#contact",
  },
  {
    id: "aurelia-ai-video-suite",
    title: "Aurelia Executive AI Video Campaigns",
    category: "AI Video",
    client: "Luxury Real Estate · UAE",
    year: "2026",
    summary:
      "Multilingual AI-powered property walkthroughs and founder-led briefing videos localized in English and Arabic for global investors.",
    outcome: "180+ localized videos shipped",
    image: "/projects/aurelia-video.svg",
    tags: ["AI Video", "Voice Synthesis", "Localization", "4K Pipeline"],
    link: "#contact",
  },
  {
    id: "nordicflow-ops-automation",
    title: "NordicFlow CRM & Invoice Automation",
    category: "Automation",
    client: "Logistics Group · Europe",
    year: "2025",
    summary:
      "End-to-end workflow orchestration connecting HubSpot, Slack, Xero, and custom webhooks to eliminate manual client onboarding.",
    outcome: "32 hrs/week saved per team",
    image: "/projects/nordic-automation.svg",
    tags: ["n8n", "Make", "OpenAI API", "Webhooks"],
    link: "#contact",
  },
  {
    id: "veritas-medtech-portal",
    title: "Veritas Clinical Partner Portal",
    category: "SaaS",
    client: "HealthTech · United States",
    year: "2025",
    summary:
      "Secure partner dashboard for managing clinical trial onboarding, automated document verification, and milestone notifications.",
    outcome: "99.98% uptime across 14 clinics",
    image: "/projects/veritas-portal.svg",
    tags: ["React", "Node.js", "Auth", "REST APIs"],
    link: "#contact",
  },
  {
    id: "solaris-media-engine",
    title: "Solaris Automated Content & Video Engine",
    category: "AI Video",
    client: "E-Commerce Brand · United Kingdom",
    year: "2025",
    summary:
      "Automated pipeline turning product briefs into studio-grade AI product explainers, social cutdowns, and scheduled distribution.",
    outcome: "4x content output at 60% lower cost",
    image: "/projects/solaris-engine.svg",
    tags: ["AI Video", "Python", "Automation", "Brand Systems"],
    link: "#contact",
  },
];
