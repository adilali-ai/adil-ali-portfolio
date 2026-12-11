import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CaseStudies from "@/components/CaseStudies";
import { siteName, siteUrl } from "@/lib/seo";

export const metadata = {
  title: "Case Studies — AI Websites, SaaS, AI Video & Automation",
  description:
    "Case studies of Adil Ali's genuine projects: portfolio SEO rebuild, AQUAINTEL AI, TaleemHub and Toonimals AI video — challenge, solution, tools and results.",
  keywords: ["AI project case studies", "Next.js case study", "AI video case study", "Adil Ali projects"],
  alternates: {
    canonical: `${siteUrl}/case-studies/`,
    languages: { en: `${siteUrl}/case-studies/`, "x-default": `${siteUrl}/case-studies/` },
  },
  openGraph: {
    title: "Case Studies | Adil Ali",
    description: "Real projects, real process: portfolio SEO, AQUAINTEL AI, TaleemHub and Toonimals.",
    url: `${siteUrl}/case-studies/`,
    siteName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies | Adil Ali",
    description: "Real projects, real process: portfolio SEO, AQUAINTEL AI, TaleemHub and Toonimals.",
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <CaseStudies />
      </main>
      <Footer />
    </>
  );
}
