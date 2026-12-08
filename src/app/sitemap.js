import { siteUpdatedAt, siteUrl } from "@/lib/seo";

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
  ];
}
