import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/CaseStudyPage";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";
import { siteName, siteUrl } from "@/lib/seo";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  const url = `${siteUrl}/case-studies/${study.slug}/`;
  return {
    title: study.title,
    description: study.description,
    keywords: study.keywords,
    alternates: { canonical: url, languages: { en: url, "x-default": url } },
    openGraph: {
      title: `${study.title} | Adil Ali`,
      description: study.description,
      url,
      siteName,
      locale: "en_US",
      type: "article",
      publishedTime: study.date,
      authors: ["Adil Ali"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} | Adil Ali`,
      description: study.description,
    },
  };
}

export default async function CaseStudyRoute({ params }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  return <CaseStudyPage study={study} />;
}
