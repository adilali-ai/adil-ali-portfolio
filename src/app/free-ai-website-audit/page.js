import FreeAuditPage from "@/components/FreeAuditPage";
import { siteName, siteUrl } from "@/lib/seo";

const url = `${siteUrl}/free-ai-website-audit/`;

export const metadata = {
  title: "Free AI Website Audit — Speed, SEO & AI Search Check",
  description:
    "Get a free AI website audit from Adil Ali: speed, mobile experience, Google SEO, AI search readiness and conversion fixes that bring more customers. No obligation.",
  keywords: [
    "free website audit",
    "free SEO audit",
    "AI website audit",
    "website speed check",
    "small business website audit",
  ],
  alternates: {
    canonical: url,
    languages: { en: url, "x-default": url },
  },
  openGraph: {
    title: "Free AI Website Audit | Adil Ali",
    description:
      "Free review of your website speed, Google SEO, AI search readiness and conversion basics — with the fixes that matter most.",
    url,
    siteName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free AI Website Audit | Adil Ali",
    description:
      "Free review of your website speed, Google SEO, AI search readiness and conversion basics.",
  },
};

export default function FreeAuditRoute() {
  return <FreeAuditPage />;
}
