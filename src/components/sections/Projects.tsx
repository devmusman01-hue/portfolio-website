import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ExternalLink, Github, BookOpen, ArrowUpRight } from 'lucide-react';
import { useProjects } from '../../hooks/usePortfolioData';
import type { Project } from '../../lib/supabase';
import { getCaseStudy } from '../../lib/caseStudies';
import SectionHeading from '../SectionHeading';
import CaseStudyModal from '../CaseStudyModal';

type Filter = 'all' | 'landing_page' | 'portal';

// Background accents, cycled per card.
const accents = [
  'from-primary-500 via-teal-500 to-emerald-500',
  'from-sky-500 via-blue-500 to-indigo-500',
  'from-violet-500 via-purple-500 to-fuchsia-500',
  'from-amber-400 via-orange-500 to-rose-500',
  'from-pink-500 via-rose-500 to-primary-500',
];

// Phones get their own card motion; laptops keep the scroll-stacking cards.
function useIsPhone() {
  const [phone, setPhone] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const on = () => setPhone(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return phone;
}

function Projects() {
  const { projects, loading } = useProjects();
  const [filter, setFilter] = useState<Filter>('all');
  const [visibleCount, setVisibleCount] = useState(6);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filtered = projects.filter((p) => filter === 'all' || p.category === filter);
  const shown = filtered.slice(0, visibleCount);

  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] });

  return (
    <section id="projects" className="relative bg-neutral-50">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24">
        <SectionHeading
          eyebrow="Selected Work"
          title="Products I've built and launched"
          subtitle="Real products, live on the web. Open a case study to see the problem each one solves."
        />

        <div className="flex sm:justify-center mb-6">
          <div className="grid grid-cols-3 w-full sm:w-auto sm:inline-flex sm:flex-wrap justify-center gap-1 whitespace-nowrap bg-white border border-neutral-200 rounded-full p-1.5 shadow-soft">
            {([
              { key: 'all', label: 'All Projects', short: 'All' },
              { key: 'portal', label: 'Web Apps & Portals', short: 'Web Apps' },
              { key: 'landing_page', label: 'Websites', short: 'Websites' },
            ] as { key: Filter; label: string; short: string }[]).map((tab) => (
              <button
                key={tab.key}
                onClick={() => {
                  setFilter(tab.key);
                  setVisibleCount(6);
                }}
                className={`relative px-2 sm:px-5 py-2 text-sm font-semibold rounded-full transition-colors ${
                  filter === tab.key ? 'text-white' : 'text-neutral-500 hover:text-neutral-800'
                }`}
              >
                {filter === tab.key && (
                  <motion.span layoutId="project-filter" className="absolute inset-0 rounded-full bg-primary-600 shadow-glow" />
                )}
                <span className="relative sm:hidden">{tab.short}</span>
                <span className="relative hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <p className="text-center text-neutral-500 py-16">Loading projects...</p>
      ) : shown.length === 0 ? (
        <p className="text-center text-neutral-500 py-16">No projects in this category yet.</p>
      ) : (
        // Scroll-stacking cards: each project slides up over the previous one.
        // Bottom padding leaves room so the last card never covers what follows.
        <div ref={stackRef} key={filter} className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8 pb-10 lg:pb-[12vh]">
          {shown.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              total={shown.length}
              progress={scrollYProgress}
              onCaseStudy={() => setActiveProject(project)}
            />
          ))}
        </div>
      )}

      {filtered.length > visibleCount && (
        <div className="text-center pb-20">
          <button onClick={() => setVisibleCount((n) => n + 6)} className="btn-secondary">
            Show more projects
          </button>
        </div>
      )}
      <div className="pb-14" />

      <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}

function ProjectCard({
  project,
  index,
  total,
  progress,
  onCaseStudy,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onCaseStudy: () => void;
}) {
  const targetScale = 1 - (total - index - 1) * 0.04;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const study = getCaseStudy(project.title);
  const accent = accents[index % accents.length];
  const phone = useIsPhone();

  return (
    <motion.div
      className="py-3 lg:py-0 lg:sticky lg:top-24 lg:h-[78vh] lg:min-h-[540px] flex items-start"
      // On phones each card rises into view as you reach it.
      initial={phone ? { opacity: 0, y: 48 } : false}
      whileInView={phone ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        style={{ scale, top: `${index * 22}px` }}
        className="relative w-full origin-top rounded-[2rem] bg-ink-950 text-white overflow-hidden shadow-soft-lg border border-white/10"
      >
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-25" />
        <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-5 sm:gap-8 lg:gap-12 px-4 pt-4 pb-7 sm:p-10 lg:p-12 items-center">
          <div className="order-2 lg:order-1 px-2 sm:px-0">
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <span className="font-display text-sm font-bold text-neutral-500">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-primary-200 text-xs font-semibold uppercase tracking-wide">
                {project.category === 'landing_page' ? 'Website' : 'Web App'}
              </span>
            </div>
            <h3 className="text-[1.6rem] leading-tight sm:text-4xl font-bold text-white mb-2 sm:mb-3">{project.title}</h3>
            {study && <p className="text-[15px] sm:text-base text-primary-300 font-medium leading-snug mb-5 sm:mb-3">{study.tagline}</p>}
            <p className={`${study ? 'hidden sm:block' : 'line-clamp-2'} text-sm sm:text-base text-neutral-300 leading-relaxed mb-5 sm:mb-6 sm:line-clamp-4`}>{project.description}</p>

            {study && (
              <div className="grid grid-cols-3 divide-x divide-white/10 sm:divide-x-0 rounded-2xl border border-white/10 bg-white/[0.03] sm:border-0 sm:bg-transparent sm:gap-3 mb-5 sm:mb-6">
                {study.highlights.map((h) => (
                  <div key={h.label} className="px-3 py-3 sm:rounded-xl sm:bg-white/5 sm:border sm:border-white/10">
                    <p className="font-display text-lg sm:text-xl font-bold text-white">{h.value}</p>
                    <p className="text-[11px] text-neutral-400 leading-tight mt-0.5">{h.label}</p>
                  </div>
                ))}
              </div>
            )}

            {project.tech_stack.length > 0 && (
              <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6 sm:mb-7">
                {project.tech_stack.slice(0, 6).map((t, i) => (
                  <span key={t} className={`${i >= 4 ? 'hidden sm:inline-block' : ''} px-2.5 py-1 text-xs font-medium rounded-lg bg-white/5 text-neutral-300 border border-white/10`}>
                    {t}
                  </span>
                ))}
                {project.tech_stack.length > 4 && (
                  <span className="sm:hidden px-2.5 py-1 text-xs font-medium rounded-lg text-neutral-400">
                    +{project.tech_stack.length - 4} more
                  </span>
                )}
              </div>
            )}

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
              <button onClick={onCaseStudy} className="btn-primary whitespace-nowrap !px-3 sm:!px-6 !py-3 sm:!py-2.5 text-sm">
                <BookOpen size={16} className="mr-1.5" />
                <span className="sm:hidden">Case study</span>
                <span className="hidden sm:inline">View case study</span>
              </button>
              {project.live_url && (
                <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="btn-ghost-dark whitespace-nowrap !px-3 sm:!px-6 !py-3 sm:!py-2.5 text-sm">
                  <ExternalLink size={16} className="mr-1.5" />
                  Visit site
                </a>
              )}
              {project.github_url && (
                <a href={project.github_url} target="_blank" rel="noopener noreferrer" aria-label="Source code" className="hidden sm:inline-flex btn-ghost-dark !py-2.5 !px-3.5 text-sm">
                  <Github size={16} />
                </a>
              )}
            </div>
          </div>

          {/* Preview */}
          <motion.button
            onClick={onCaseStudy}
            className={`order-1 lg:order-2 group relative block w-full aspect-[16/11] sm:aspect-[16/10] rounded-[1.4rem] sm:rounded-3xl bg-gradient-to-br ${accent} p-2.5 sm:p-5 overflow-hidden text-left`}
            aria-label={`Open ${project.title} case study`}
            initial={phone ? { scale: 0.9, rotate: -2 } : false}
            whileInView={phone ? { scale: 1, rotate: 0 } : undefined}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />
            <div className="relative h-full rounded-2xl bg-ink-900 ring-1 ring-white/20 shadow-soft-lg overflow-hidden flex flex-col">
              <div className="flex items-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 bg-ink-800 border-b border-white/10">
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-rose-400" />
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-amber-400" />
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-400" />
                <span className="ml-3 text-[11px] text-neutral-400 truncate">
                  {project.live_url?.replace(/^https?:\/\//, '').replace(/\/$/, '') || project.title}
                </span>
              </div>
              <div className="relative flex-1 overflow-hidden">
                {project.thumbnail_url ? (
                  <img
                    src={project.thumbnail_url}
                    alt={project.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-top animate-site-pan sm:animate-none group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="px-6 text-center font-display text-3xl sm:text-5xl font-bold text-white/90">{project.title}</span>
                  </div>
                )}
              </div>
            </div>
            <span className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-ink-950 flex items-center justify-center shadow-soft-lg sm:scale-90 sm:opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all">
              <ArrowUpRight size={18} />
            </span>
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Projects;
