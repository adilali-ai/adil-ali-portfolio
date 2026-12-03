import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Adil Ali — Web Developer, SaaS Builder, AI Video & Automation Specialist",
  description:
    "Personal portfolio of Adil Ali, a Web Developer & SaaS Builder, AI Video Creator, and Automation Specialist from Pakistan serving international clients worldwide.",
  keywords: [
    "Adil Ali",
    "Web Developer",
    "SaaS Builder",
    "AI Video Creator",
    "Automation Specialist",
    "Next.js Developer",
    "Pakistan",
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
      </head>
      <body className="min-h-full flex flex-col bg-bg text-ink selection:bg-gold/40 selection:text-ink">
        {children}
      </body>
    </html>
  );
}
