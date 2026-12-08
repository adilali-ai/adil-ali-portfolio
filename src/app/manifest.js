import { siteDescription, siteName } from "@/lib/seo";

export default function manifest() {
  return {
    name: siteName,
    short_name: "Adil Ali",
    description: siteDescription,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#080e1c",
    theme_color: "#080e1c",
    lang: "en",
    categories: ["business", "productivity", "technology"],
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/opengraph-image",
        sizes: "1200x630",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
