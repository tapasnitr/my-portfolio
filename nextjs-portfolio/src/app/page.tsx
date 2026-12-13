import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Stage from "@/components/Stage";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stage n={1} title="What I can build for you" from="#2563eb" to="#7c3aed">
          <Services />
        </Stage>
        <Stage n={2} title="Proof: products I shipped" from="#7c3aed" to="#2563eb">
          <Work />
        </Stage>
        <Stage n={3} title="The tools behind them" from="#2563eb" to="#0d9488">
          <Skills />
        </Stage>
        <Stage n={4} title="Who builds it" from="#0d9488" to="#059669">
          <About />
        </Stage>
        <Stage n={5} title="How we work together" from="#059669" to="#d97706">
          <Process />
        </Stage>
        <Stage n={6} title="Launch your idea" from="#d97706" to="#4f46e5">
          <Contact />
        </Stage>
      </main>
      <Footer />
    </>
  );
}
