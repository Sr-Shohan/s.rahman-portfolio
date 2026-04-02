import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Philosophy from "@/components/Philosophy";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Publications from "@/components/Publications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Subtle noise overlay for texture */}
      <div className="noise-overlay" />

      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Philosophy />
        <Skills />
        <Publications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
