import Hero from "@/components/Hero";
import About from "@/components/About";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-950 text-white">
        <Hero />
        <About />
        <Skills />
       <Projects /> 
       <Contact />
      </main>
      <Footer />
    </>
  );
}