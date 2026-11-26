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

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#F8F7F3] text-[#0F2040] selection:bg-[#C9A227]/20 selection:text-[#0F2040]">
        {children}
      </body>
    </html>
  );
}
