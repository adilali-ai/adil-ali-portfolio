import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import SelectedWork from "@/components/SelectedWork";
import CaseStudies from "@/components/CaseStudies";
import Certificates from "@/components/Certificates";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import Faq from "@/components/Faq";
import AuditCta from "@/components/AuditCta";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Services />
        <SelectedWork />
        <CaseStudies />
        <Certificates />
        <Process />
        <Testimonials />
        <Blog />
        <Faq />
        <AuditCta />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
