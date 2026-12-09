import { faqs } from "@/data/faqs";
import { certificates } from "@/data/certificates";

export const siteUrl = "https://adilali-studio.netlify.app";
export const siteName = "Adil Ali Portfolio";
export const siteTitle = "Adil Ali | AI Websites, SaaS, AI Video & Automation";
export const siteDescription =
  "Adil Ali is an AI creator and Next.js developer in Pakistan building AI websites, SaaS products, AI videos and business automation for clients worldwide.";
export const siteUpdatedAt = "2026-12-09";

export const keywords = [
  "Adil Ali",
  "Adil Ali AI creator",
  "Adil Ali portfolio",
  "AI creator Pakistan",
  "AI website developer Pakistan",
  "Next.js developer Pakistan",
  "hire Next.js developer",
  "SaaS developer Pakistan",
  "SaaS builder",
  "AI automation specialist Pakistan",
  "business automation services",
  "AI workflow automation",
  "n8n automation expert",
  "Make automation specialist",
  "AI video creator Pakistan",
  "Google Flow AI video creator",
  "ElevenLabs voiceover services",
  "CapCut video editor",
  "ChatGPT workflow consultant",
  "prompt engineering services",
  "AI digital entrepreneur Pakistan",
  "AQUAINTEL AI",
  "TaleemHub",
  "Toonimals",
];

const personId = `${siteUrl}/#adil-ali`;
const websiteId = `${siteUrl}/#website`;
const profilePageId = `${siteUrl}/#profilepage`;
const serviceId = `${siteUrl}/#professional-services`;

const services = [
  {
    name: "AI Website Development with Next.js",
    description:
      "Responsive, search-friendly AI-powered websites and landing pages built with Next.js and React.",
  },
  {
    name: "SaaS Development",
    description:
      "SaaS products, dashboards, APIs, authentication, subscriptions, and Stripe billing.",
  },
  {
    name: "AI Video Creation and Voiceover",
    description:
      "AI promotional and educational videos created with Google Flow, ElevenLabs voiceovers, and CapCut editing.",
  },
  {
    name: "AI Workflow and Business Automation",
    description:
      "Automation systems for leads, content, CRM updates, notifications, and repetitive operations using n8n, Make, and AI agents.",
  },
];

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${siteUrl}/`,
      name: siteName,
      alternateName: ["Adil Ali Studio", "Adil Ali — AI Creator"],
      description: siteDescription,
      inLanguage: "en",
      publisher: { "@id": personId },
      about: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": profilePageId,
      url: `${siteUrl}/`,
      name: siteTitle,
      description: siteDescription,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${siteUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        caption:
          "Adil Ali, AI Creator and Digital Entrepreneur — AI Video, Automation, SaaS and Web Development",
      },
      dateModified: siteUpdatedAt,
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": personId,
      name: "Adil Ali",
      alternateName: "Adil Ali AI Creator",
      url: `${siteUrl}/`,
      image: `${siteUrl}/opengraph-image`,
      email: "mailto:adilpst2020@gmail.com",
      telephone: "+923475141026",
      jobTitle: [
        "AI Creator",
        "Digital Entrepreneur",
        "Next.js Developer",
        "SaaS Builder",
        "AI Video Creator",
        "Automation Specialist",
      ],
      description:
        "Adil Ali is an AI creator and digital entrepreneur based in Mansehra, Pakistan. He builds AI-powered websites, SaaS products, AI videos, and business automation systems.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mansehra",
        addressRegion: "Khyber Pakhtunkhwa",
        addressCountry: "PK",
      },
      nationality: {
        "@type": "Country",
        name: "Pakistan",
      },
      knowsLanguage: ["English", "Urdu"],
      knowsAbout: [
        "Artificial intelligence",
        "AI website development",
        "Next.js",
        "React",
        "SaaS development",
        "Stripe billing",
        "AI video generation",
        "Google Flow",
        "ElevenLabs AI voice generation",
        "CapCut video editing",
        "ChatGPT workflows",
        "Prompt engineering",
        "Workflow automation",
        "n8n",
        "Make",
        "Search engine optimization",
      ],
      sameAs: [
        "https://www.linkedin.com/in/adil-ali-81408044a/",
        "https://github.com/adilali-ai",
      ],
      hasCredential: certificates.map((certificate) => ({
        "@type": "EducationalOccupationalCredential",
        name: certificate.name,
        credentialCategory: certificate.type,
        recognizedBy: {
          "@type": "Organization",
          name: "Google",
        },
        url: certificate.verifyUrl,
      })),
      subjectOf: [
        {
          "@type": "CreativeWork",
          name: "AQUAINTEL AI",
          description: "An AI-powered project created by Adil Ali.",
          creator: { "@id": personId },
        },
        {
          "@type": "CreativeWork",
          name: "TaleemHub",
          description: "An AI website and automation project by Adil Ali.",
          creator: { "@id": personId },
        },
        {
          "@type": "CreativeWork",
          name: "Toonimals",
          description:
            "Cinematic 3D animal guardian adventures and an AI-powered YouTube project by Adil Ali.",
          creator: { "@id": personId },
        },
        {
          "@type": "CreativeWork",
          name: "Advanced ChatGPT Workflow",
          description:
            "An educational video series about advanced ChatGPT workflows by Adil Ali.",
          creator: { "@id": personId },
        },
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": serviceId,
      name: "Adil Ali — AI Websites, SaaS, AI Video and Automation",
      url: `${siteUrl}/#services`,
      description:
        "Remote AI website development, SaaS building, AI video creation, and business automation services by Adil Ali.",
      provider: { "@id": personId },
      founder: { "@id": personId },
      email: "mailto:adilpst2020@gmail.com",
      telephone: "+923475141026",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mansehra",
        addressRegion: "Khyber Pakhtunkhwa",
        addressCountry: "PK",
      },
      areaServed: [
        { "@type": "Country", name: "Pakistan" },
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Place", name: "Worldwide" },
      ],
      serviceType: services.map((service) => service.name),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Adil Ali digital services",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.name,
            description: service.description,
            provider: { "@id": personId },
            areaServed: "Worldwide",
          },
        })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      url: `${siteUrl}/#faq`,
      name: "Frequently asked questions about Adil Ali",
      isPartOf: { "@id": websiteId },
      about: { "@id": personId },
      inLanguage: "en",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Adil Ali Portfolio",
          item: `${siteUrl}/`,
        },
      ],
    },
  ],
};
