import { Plus_Jakarta_Sans } from "next/font/google";
import {
  keywords,
  siteDescription,
  siteName,
  siteTitle,
  siteUrl,
  structuredData,
} from "@/lib/seo";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Adil Ali",
  },
  description: siteDescription,
  keywords,
  applicationName: siteName,
  authors: [{ name: "Adil Ali", url: siteUrl }],
  creator: "Adil Ali",
  publisher: "Adil Ali",
  category: "technology",
  classification: "AI creator portfolio",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: `${siteUrl}/`,
    languages: {
      en: `${siteUrl}/`,
      "x-default": `${siteUrl}/`,
    },
    types: {
      "text/plain": [
        { url: "/llms.txt", title: "Adil Ali portfolio summary for AI systems" },
        {
          url: "/llms-full.txt",
          title: "Adil Ali portfolio fact sheet for AI systems",
        },
      ],
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: `${siteUrl}/`,
    siteName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
  process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
    ? {
        verification: {
          ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
            ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
            : {}),
          ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
            ? {
                other: {
                  "msvalidate.01":
                    process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION,
                },
              }
            : {}),
        },
      }
    : {}),
  other: {
    "geo.region": "PK-KP",
    "geo.placename": "Mansehra, Pakistan",
    "DC.title": siteTitle,
    "DC.creator": "Adil Ali",
    "DC.description": siteDescription,
    "DC.language": "en",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f7f3" },
    { media: "(prefers-color-scheme: dark)", color: "#080e1c" },
  ],
};

// Runs synchronously while the HTML is parsed, before first paint, so a
// stored light-theme choice is applied with no flash and no hydration
// mismatch (Next.js "Preventing Flash Before Hydration" guide). Dark is
// the default: no class is added unless the stored choice is "light".
const themeScript = `(function(){try{var t=localStorage.getItem('adil-ali-theme');if(t==='light'){document.documentElement.classList.add('light');}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} h-full`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-ink selection:bg-gold/40 selection:text-ink">
        {children}
      </body>
    </html>
  );
}
