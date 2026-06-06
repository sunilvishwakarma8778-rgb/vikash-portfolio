import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Software from "./components/Software";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A192F] overflow-x-hidden">
      <Hero />
      <About />
      <Education />
      <Skills />
      <Software />
      <Projects />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}