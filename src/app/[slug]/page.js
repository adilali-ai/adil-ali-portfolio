import { notFound } from "next/navigation";
import ServicePage from "@/components/ServicePage";
import { getServicePage, servicePages } from "@/data/services";
import { siteName, siteUrl } from "@/lib/seo";


export function generateStaticParams() {
  return servicePages.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) return {};

  const url = `${siteUrl}/${service.slug}/`;
  return {
    title: service.title,
    description: service.description,
    keywords: service.keywords,
    alternates: {
      canonical: url,
      languages: { en: url, "x-default": url },
    },
    openGraph: {
      title: `${service.title} | Adil Ali`,
      description: service.description,
      url,
      siteName,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | Adil Ali`,
      description: service.description,
    },
  };
}

export default async function ServiceRoute({ params }) {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) notFound();
  return <ServicePage service={service} />;
}
