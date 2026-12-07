import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StationGap from "@/components/StationGap";
import SystemWorld from "@/components/SystemWorld";

export default function Page() {
  return (
    <>
      <SystemWorld />
      <Navbar />
      <main>
        <Hero />
        <StationGap id="services" />
        <Services />
        <StationGap id="work" />
        <Work />
        <StationGap id="skills" />
        <Skills />
        <StationGap id="about" />
        <About />
        <StationGap id="process" />
        <Process />
        <StationGap id="contact" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
