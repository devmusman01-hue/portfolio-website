import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import Projects from '../components/sections/Projects';
import TechStack from '../components/sections/TechStack';
import Experience from '../components/sections/Experience';
import Certifications from '../components/sections/Certifications';
import Contact from '../components/sections/Contact';

function Portfolio() {
  return (
    <div>
      <Hero />
      <Services />
      <Projects />
      <TechStack />
      <Experience />
      <Certifications />
      <Contact />
    </div>
  );
}

export default Portfolio;
