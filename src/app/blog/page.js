import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Blog from "@/components/Blog";
import { siteName, siteUrl } from "@/lib/seo";

export const metadata = {
  title: "Blog — AI Video, Social Media, Websites & Automation",
  description:
    "Practical articles by Adil Ali on AI video, short-form content, social media, websites and n8n business automation for founders and small businesses.",
  keywords: [
    "AI website blog",
    "Next.js blog",
    "AI automation articles",
    "AI video business",
    "Adil Ali blog",
  ],
  alternates: {
    canonical: `${siteUrl}/blog/`,
    languages: { en: `${siteUrl}/blog/`, "x-default": `${siteUrl}/blog/` },
  },
  openGraph: {
    title: "Blog — AI Video, Social Media, Websites & Automation | Adil Ali",
    description:
      "Practical articles by Adil Ali on AI video, social media, websites and business automation.",
    url: `${siteUrl}/blog/`,
    siteName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — AI Video, Social Media, Websites & Automation | Adil Ali",
    description:
      "Practical articles by Adil Ali on AI video, social media, websites and business automation.",
  },
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Blog />
      </main>
      <Footer />
    </>
  );
}
