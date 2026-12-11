import { siteUpdatedAt, siteUrl } from "@/lib/seo";
import { servicePages } from "@/data/services";
import { articles } from "@/data/articles";

export default function sitemap() {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date(`${siteUpdatedAt}T00:00:00.000Z`),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${siteUrl}/opengraph-image`],
      alternates: {
        languages: {
          en: `${siteUrl}/`,
          "x-default": `${siteUrl}/`,
        },
      },
    },
    ...servicePages.map((service) => ({
      url: `${siteUrl}/${service.slug}/`,
      lastModified: new Date(`${siteUpdatedAt}T00:00:00.000Z`),
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${siteUrl}/${service.slug}/`,
          "x-default": `${siteUrl}/${service.slug}/`,
        },
      },
    })),
    {
      url: `${siteUrl}/free-ai-website-audit/`,
      lastModified: new Date(`${siteUpdatedAt}T00:00:00.000Z`),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/blog/`,
      lastModified: new Date(`${siteUpdatedAt}T00:00:00.000Z`),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...articles.map((article) => ({
      url: `${siteUrl}/blog/${article.slug}/`,
      lastModified: new Date(`${article.date}T00:00:00.000Z`),
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  ];
}
