import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GlowingCursor from './components/GlowingCursor';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useReveal from './hooks/useReveal';

function App() {
  useReveal();
  return (
    <>
      <div className="page-backdrop" aria-hidden="true" />
      <Navbar />
      <GlowingCursor />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
