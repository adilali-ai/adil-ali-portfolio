import { notFound } from "next/navigation";
import ArticlePage from "@/components/ArticlePage";
import { articles, getArticle } from "@/data/articles";
import { siteName, siteUrl } from "@/lib/seo";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  const url = `${siteUrl}/blog/${article.slug}/`;
  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    alternates: {
      canonical: url,
      languages: { en: url, "x-default": url },
    },
    openGraph: {
      title: `${article.title} | Adil Ali`,
      description: article.description,
      url,
      siteName,
      locale: "en_US",
      type: "article",
      publishedTime: article.date,
      authors: ["Adil Ali"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.title} | Adil Ali`,
      description: article.description,
    },
  };
}

export default async function ArticleRoute({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  return <ArticlePage article={article} />;
}
