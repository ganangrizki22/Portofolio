import Navbar from "./components/Navbar/Navbar.jsx";
import ThemeToggle from "./components/ThemeToggle/ThemeToggle.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Highlights from "./components/Highlights/Highlights.jsx";
import About from "./components/About/About.jsx";
import Experience from "./components/Experience/Experience.jsx";
import Testimonials from "./components/Testimonials/Testimonials.jsx";
import Skills from "./components/Skills/Skills.jsx";
import Projects from "./components/Projects/Projects.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress.jsx";
import BackToTop from "./components/BackToTop/BackToTop.jsx";

function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Experience />
        <Testimonials />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <div className="floating-actions position-fixed bottom-0 end-0 d-flex flex-column align-items-end gap-2 m-3 m-sm-4">
        <BackToTop />
        <ThemeToggle />
      </div>
    </>
  );
}

export default App;
