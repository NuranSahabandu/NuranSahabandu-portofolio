import Hero from "@/sections/Hero";
import Experience from "@/sections/Experience";
import Certifications from "@/sections/Certifications";
import Skills from "@/sections/Skills";
import About from "@/sections/About";
import Projects from "@/sections/Projects";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <main id="content" tabIndex={-1}>
      <Hero />
      <Experience />
      <Certifications />
      <Skills />
      <About />
      <Projects />
      <Contact />
    </main>
  );
}
