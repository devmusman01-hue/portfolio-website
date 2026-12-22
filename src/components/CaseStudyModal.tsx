import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, Target, Lightbulb, CheckCircle2 } from 'lucide-react';
import type { Project } from '../lib/supabase';
import { getCaseStudy } from '../lib/caseStudies';

function CaseStudyModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const study = project ? getCaseStudy(project.title) : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} case study`}
            initial={{ y: 60, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', damping: 26, stiffness: 260 }}
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl shadow-soft-lg"
          >
            <button
              onClick={onClose}
              aria-label="Close case study"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-neutral-900 hover:bg-white"
            >
              <X size={18} />
            </button>

            {/* Header */}
            <div className="relative bg-ink-950 text-white overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />
              <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 p-7 sm:p-10 items-center">
                <div>
                  <p className="eyebrow-dark mb-3">Case study</p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">{project.title}</h2>
                  <p className="text-neutral-300 text-lg">{study?.tagline || project.description}</p>
                  <div className="flex flex-wrap gap-3 mt-6">
                    {project.live_url && (
                      <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="btn-primary !py-2.5 text-sm">
                        <ExternalLink size={16} className="mr-1.5" />
                        Visit live site
                      </a>
                    )}
                    {project.github_url && (
                      <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="btn-ghost-dark !py-2.5 text-sm">
                        <Github size={16} className="mr-1.5" />
                        Source code
                      </a>
                    )}
                  </div>
                </div>
                {project.thumbnail_url && (
                  <motion.img
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 }}
                    src={project.thumbnail_url}
                    alt={project.title}
                    className="w-full rounded-2xl ring-1 ring-white/10 shadow-soft-lg object-cover aspect-video"
                  />
                )}
              </div>
            </div>

            <div className="p-7 sm:p-10 space-y-10">
              {study && (
                <div className="grid grid-cols-3 gap-3 sm:gap-5">
                  {study.highlights.map((h, i) => (
                    <motion.div
                      key={h.label}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.08 }}
                      className="rounded-2xl bg-primary-50 border border-primary-100 p-4 sm:p-5 text-center"
                    >
                      <p className="font-display text-2xl sm:text-3xl font-bold text-primary-700">{h.value}</p>
                      <p className="text-xs sm:text-sm text-neutral-600 mt-1">{h.label}</p>
                    </motion.div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-neutral-200 p-6">
                  <div className="flex items-center gap-2.5 mb-3">
                    <Target size={18} className="text-rose-500" />
                    <h3 className="text-base font-semibold text-neutral-900">The challenge</h3>
                  </div>
                  <p className="text-neutral-600 leading-relaxed">
                    {study?.challenge || 'The client needed a reliable, modern web product that was easy for their users to pick up.'}
                  </p>
                </div>
                <div className="rounded-2xl border border-neutral-200 p-6">
                  <div className="flex items-center gap-2.5 mb-3">
                    <Lightbulb size={18} className="text-amber-500" />
                    <h3 className="text-base font-semibold text-neutral-900">The solution</h3>
                  </div>
                  <p className="text-neutral-600 leading-relaxed">{study?.solution || project.description}</p>
                </div>
              </div>

              {study && (
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-4">Key features</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {study.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-neutral-700">
                        <CheckCircle2 size={17} className="text-primary-600 mt-0.5 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.tech_stack.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-4">Built with</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tech_stack.map((t) => (
                      <span key={t} className="chip !text-sm">{t}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CaseStudyModal;
