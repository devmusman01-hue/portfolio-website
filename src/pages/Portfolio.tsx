import { lazy, Suspense, useEffect } from 'react';
import Hero from '../components/sections/Hero';

// Only the hero is in the first download, so the page shows up quickly.
// The sections below it load in the background straight after.
const loaders = {
  services: () => import('../components/sections/Services'),
  projects: () => import('../components/sections/Projects'),
  stack: () => import('../components/sections/TechStack'),
  experience: () => import('../components/sections/Experience'),
  certifications: () => import('../components/sections/Certifications'),
  contact: () => import('../components/sections/Contact'),
};
const Services = lazy(loaders.services);
const Projects = lazy(loaders.projects);
const TechStack = lazy(loaders.stack);
const Experience = lazy(loaders.experience);
const Certifications = lazy(loaders.certifications);
const Contact = lazy(loaders.contact);

// Keeps the menu links working while a section is still loading.
function Placeholder({ id }: { id: string }) {
  return <div id={id} className="min-h-screen" />;
}

function Portfolio() {
  useEffect(() => {
    Object.values(loaders).forEach((load) => load());
  }, []);

  return (
    <div>
      <Hero />
      <Suspense fallback={<Placeholder id="services" />}>
        <Services />
      </Suspense>
      <Suspense fallback={<Placeholder id="projects" />}>
        <Projects />
      </Suspense>
      <Suspense fallback={<Placeholder id="stack" />}>
        <TechStack />
      </Suspense>
      <Suspense fallback={<Placeholder id="experience" />}>
        <Experience />
      </Suspense>
      <Suspense fallback={null}>
        <Certifications />
      </Suspense>
      <Suspense fallback={<Placeholder id="contact" />}>
        <Contact />
      </Suspense>
    </div>
  );
}

export default Portfolio;
