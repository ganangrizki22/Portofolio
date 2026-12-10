import Hero from "../components/Hero/Hero.jsx";
import Highlights from "../components/Highlights/Highlights.jsx";
import About from "../components/About/About.jsx";
import Experience from "../components/Experience/Experience.jsx";
import Testimonials from "../components/Testimonials/Testimonials.jsx";
import Skills from "../components/Skills/Skills.jsx";
import Projects from "../components/Projects/Projects.jsx";
import Contact from "../components/Contact/Contact.jsx";
import usePageTitle from "../hooks/usePageTitle.js";

// Halaman utama (/): portofolio.
function PortfolioPage() {
  usePageTitle(
    "Ganang Rizki Haryadi — Website Developer",
    "Portofolio Ganang Rizki Haryadi, Website Developer berpengalaman membangun website modern dan responsif dengan React, Vue.js, dan Node.js.",
    "/",
  );
  return (
    <>
      <Hero />
      <Highlights />
      <About />
      <Experience />
      <Testimonials />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}

export default PortfolioPage;
