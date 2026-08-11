import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { useProjects } from '../../hooks/usePortfolioData';
import type { Project } from '../../lib/supabase';
import SectionHeading from '../SectionHeading';

function Projects() {
  const { projects, loading } = useProjects();
  const [filter, setFilter] = useState<'all' | 'landing_page' | 'portal'>('all');
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredProjects = projects.filter(
    (project) => filter === 'all' || project.category === filter
  );

  const displayedProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = filteredProjects.length > visibleCount;

  if (loading) {
    return (
      <section id="projects" className="py-24 bg-neutral-50">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">Loading projects...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-24 bg-neutral-50">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="A collection of my work showcasing web development and application building expertise."
        />

        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap justify-center gap-1 bg-white border border-neutral-200 rounded-full p-1.5 shadow-soft">
            {[
              { key: 'all', label: 'All Projects' },
              { key: 'landing_page', label: 'Landing Pages' },
              { key: 'portal', label: 'Portals/Web Apps' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => {
                  setFilter(tab.key as typeof filter);
                  setVisibleCount(6);
                }}
                className={`px-5 py-2 text-sm font-semibold rounded-full transition-all duration-200 ${
                  filter === tab.key
                    ? 'bg-primary-600 text-white shadow-glow'
                    : 'text-neutral-500 hover:text-neutral-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 text-neutral-500">
            <p>No projects found in this category.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {displayedProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>

            {hasMore && (
              <div className="text-center mt-12">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 6)}
                  className="btn-secondary"
                >
                  Load More Projects
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="card group hover:-translate-y-1.5"
    >
      <div className="aspect-video bg-neutral-100 relative overflow-hidden">
        {project.thumbnail_url ? (
          <img
            src={project.thumbnail_url}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-neutral-400">
            <span className="text-4xl font-display font-bold">
              {project.title.charAt(0)}
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4 gap-2">
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="w-10 h-10 rounded-full bg-white/95 text-neutral-900 flex items-center justify-center translate-y-2 group-hover:translate-y-0 transition-transform duration-300 hover:bg-primary-500 hover:text-white"
              aria-label="View live project"
            >
              <ArrowUpRight size={18} />
            </a>
          )}
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="w-10 h-10 rounded-full bg-white/95 text-neutral-900 flex items-center justify-center translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75 hover:bg-neutral-900 hover:text-white"
              aria-label="View source code"
            >
              <Github size={18} />
            </a>
          )}
        </div>

        <div className="absolute top-3 left-3">
          <span
            className={`px-3 py-1 text-xs font-semibold rounded-full backdrop-blur-sm ${
              project.category === 'landing_page'
                ? 'bg-blue-500/90 text-white'
                : 'bg-emerald-500/90 text-white'
            }`}
          >
            {project.category === 'landing_page' ? 'Landing Page' : 'Portal/Web App'}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 mb-2">
          {project.title}
        </h3>
        <p className="text-sm text-neutral-600 mb-4 line-clamp-2 leading-relaxed">
          {project.description}
        </p>

        {project.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {project.tech_stack.slice(0, 4).map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-2">
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 btn-primary text-sm !py-2.5"
            >
              <ExternalLink size={16} className="mr-1.5" />
              Live Link
            </a>
          )}
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-sm !py-2.5 !px-4"
            >
              <Github size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default Projects;
