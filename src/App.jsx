import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Experience from './components/sections/Experience';
import Work from './components/sections/Work';
import Education from './components/sections/Education';
import Languages from './components/sections/Languages';
import Contact from './components/sections/Contact';
import Marquee from './components/ui/Marquee';
import { marquee } from './data/site';

export default function App() {
  return (
    <>
      <a href="#projects" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <Marquee items={marquee} />
        <About />
        <Services />
        <Experience />
        <Work />
        <Education />
        <Languages />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
