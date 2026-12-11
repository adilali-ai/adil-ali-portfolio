export const caseStudies = [
  {
    slug: "adil-ali-studio-portfolio-seo",
    title: "Adil Ali Studio Portfolio: From Invisible to Indexed on Google",
    project: "Adil Ali Studio (this website)",
    category: "Website & SEO",
    description:
      "How Adil Ali rebuilt his portfolio with Next.js, technical SEO, GEO/AEO structure, service pages, a blog and a free audit offer — and got pages indexed on Google.",
    keywords: ["Next.js portfolio SEO", "technical SEO case study", "GEO AEO optimization"],
    date: "2026-12-11",
    intro:
      "This website is itself a case study. In December 2026 it was a good-looking one-page portfolio that Google could barely see: no sitemap, no structured data, no service pages, and no content answering client questions. The rebuild turned it into a client-acquisition system.",
    challenge:
      "The original site had only basic metadata, a generic headline with no name or search intent, and robots.txt and sitemap.xml returning 404. Search engines had almost nothing to index, and AI assistants had no structured facts to cite.",
    solution: [
      "Rebuilt positioning around searchable services: AI websites, Next.js SaaS, AI video and automation",
      "Added canonical URLs, Open Graph/Twitter cards, generated social image and explicit crawler rules for Google, Bing and AI search bots",
      "Added Schema.org structured data: Person, ProfessionalService, FAQ, services and credentials",
      "Published 4 dedicated service pages, each with its own keywords, FAQs and internal links",
      "Verified ownership in Google Search Console, submitted the sitemap and requested indexing",
      "Added a blog answering real client questions and a free AI website audit offer to convert visitors",
      "Showcased 9 verified Google professional certificates with public verification links",
    ],
    tools: ["Next.js", "Technical SEO", "Schema.org", "Google Search Console", "Netlify"],
    results: [
      "Next.js SaaS service page indexed on Google within days of publishing",
      "AI Website Development page accepted into Google's priority crawl queue",
      "Sitemap with homepage, 4 service pages, blog articles and audit page submitted and processed",
      "Site readable by AI search engines through structured data and llms.txt fact sheets",
    ],
    serviceSlug: "ai-website-development-pakistan",
    serviceName: "AI Website Development",
  },
  {
    slug: "aquaintel-ai",
    title: "AQUAINTEL AI: An AI-Powered Innovation Competition Project",
    project: "AQUAINTEL AI",
    category: "AI Project",
    description:
      "AQUAINTEL AI is Adil Ali's AI-powered project built for an innovation competition, combining AI product thinking, prompt engineering and presentation.",
    keywords: ["AQUAINTEL AI", "AI innovation project", "AI product development Pakistan"],
    date: "2026-12-11",
    intro:
      "AQUAINTEL AI is an AI-powered project Adil Ali founded and built for an innovation competition. It represents the product side of his work: taking an idea, shaping it with AI tools, and presenting it as a credible solution.",
    challenge:
      "Innovation competitions judge both the idea and the execution. The project needed a clear problem statement, a working AI-assisted concept, and presentation material that judges could understand quickly.",
    solution: [
      "Defined the concept and target users through structured prompt engineering and research",
      "Built the project identity and presentation around a premium dark navy and gold brand",
      "Used AI tools for content, visuals and rapid iteration of the concept",
      "Prepared the project for competition submission and public presentation",
    ],
    tools: ["ChatGPT", "Prompt Engineering", "AI Content Creation", "Brand Design"],
    results: [
      "Completed as a competition-ready AI project",
      "Became a flagship project in Adil Ali's professional brand across LinkedIn, Upwork and this portfolio",
    ],
    serviceSlug: "ai-automation-services",
    serviceName: "AI Automation Services",
  },
  {
    slug: "taleemhub",
    title: "TaleemHub: AI Website & Automation for Education",
    project: "TaleemHub",
    category: "SaaS & Automation",
    description:
      "TaleemHub is Adil Ali's education-focused AI website and automation project, built with Next.js, ChatGPT workflows and business automation.",
    keywords: ["TaleemHub", "education SaaS Pakistan", "AI automation education"],
    date: "2026-12-11",
    intro:
      "TaleemHub is an education-focused project founded by Adil Ali, a school teacher who builds technology for learning. It combines a modern website with AI and automation workflows designed for teachers and students.",
    challenge:
      "Education work is full of repetitive tasks — content preparation, communication and administration — that steal time from teaching. TaleemHub explores how AI websites and automation can give that time back.",
    solution: [
      "Designed TaleemHub as an AI website and automation systems project",
      "Applied ChatGPT workflow design for educational content creation",
      "Planned automation for repetitive education administration tasks",
      "Built the brand and project presence across LinkedIn and this portfolio",
    ],
    tools: ["Next.js", "ChatGPT Workflows", "n8n Automation", "Prompt Engineering"],
    results: [
      "Established as a founder-led education technology project",
      "Featured across Adil Ali's LinkedIn, Upwork and portfolio as a core project",
    ],
    serviceSlug: "nextjs-saas-development",
    serviceName: "Next.js SaaS Development",
  },
  {
    slug: "toonimals",
    title: "Toonimals: Cinematic 3D Animal Adventures with AI Video",
    project: "Toonimals",
    category: "AI Video",
    description:
      "Toonimals is Adil Ali's AI-powered YouTube project: cinematic 3D animal guardian adventure Shorts made with Google Flow, ElevenLabs voiceovers and CapCut.",
    keywords: ["Toonimals", "AI video YouTube channel", "Google Flow animation"],
    date: "2026-12-11",
    intro:
      "Toonimals is a YouTube channel of cinematic 3D animal guardian adventures — a fox, a buffalo and a shadow wolf in an ongoing mystery story. Every episode is created with AI video tools instead of a traditional animation studio.",
    challenge:
      "Animated storytelling normally needs a full studio. The challenge was producing consistent characters, real moving scenes, voiceover and captions on a solo creator's schedule — without settling for slideshow-style video.",
    solution: [
      "Wrote a continuing guardian-mystery story arc across episodes",
      "Generated cinematic scenes with Google Flow using detailed prompt engineering",
      "Added professional English voiceovers with ElevenLabs",
      "Edited episodes with captions and thumbnails in CapCut",
      "Rewrote episode titles story-first for YouTube Shorts discovery",
    ],
    tools: ["Google Flow", "ElevenLabs", "CapCut", "Prompt Engineering"],
    results: [
      "Published a multi-episode Shorts series with consistent characters and story",
      "Built a repeatable AI video workflow now offered to business clients",
    ],
    serviceSlug: "ai-video-creation-services",
    serviceName: "AI Video Creation Services",
  },
];

export function getCaseStudy(slug) {
  return caseStudies.find((item) => item.slug === slug);
}
