import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, MapPin, CalendarDays, CheckCircle2 } from 'lucide-react';
import { useExperience } from '../../hooks/usePortfolioData';
import SectionHeading from '../SectionHeading';

const ROTATE_MS = 6000; // time each role stays selected

function Experience() {
  const { experience, loading } = useExperience();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [sectionEl, setSectionEl] = useState<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!sectionEl) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(sectionEl);
    return () => io.disconnect();
  }, [sectionEl]);
  const count = experience.length;
  const running = inView && !paused && count > 1;

  // Move to the next role on its own every few seconds while the section is
  // on screen. Hovering the list pauses it; clicking a role restarts the timer.
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % count), ROTATE_MS);
    return () => window.clearTimeout(id);
  }, [running, active, count]);

  if (loading) {
    return (
      <section id="experience" className="py-16 sm:py-24 bg-neutral-50">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center">Loading experience...</div>
      </section>
    );
  }

  if (experience.length === 0) return null;
  const current = experience[Math.min(active, experience.length - 1)];

  return (
    <section ref={setSectionEl} id="experience" className="relative py-16 sm:py-24 bg-neutral-50 overflow-hidden">
      <div className="hidden md:block absolute top-1/3 -right-40 w-[520px] h-[520px] bg-primary-100/60 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Career Path"
          title="Where I've worked"
          subtitle="Real-world experience working with teams, deadlines and clients."
        />

        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6 lg:gap-10">
          {/* Role list */}
          <div
            className="flex flex-col gap-3"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {experience.map((exp, i) => {
              const isActive = i === active;
              return (
                <button
                  key={exp.id}
                  onClick={() => setActive(i)}
                  className={`relative text-left rounded-2xl px-5 py-4 sm:p-5 w-full transition-colors border ${
                    isActive ? 'border-transparent' : 'bg-white border-neutral-200 hover:border-primary-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="exp-active"
                      className="absolute inset-0 rounded-2xl bg-ink-950 sm:shadow-soft-lg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative block">
                    <span className={`block text-xs font-semibold mb-1.5 ${isActive ? 'text-primary-300' : 'text-primary-700'}`}>
                      {exp.start_date} — {exp.end_date || 'Present'}
                      {!exp.end_date && (
                        <span className="ml-2 inline-flex items-center gap-1 text-emerald-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Current
                        </span>
                      )}
                    </span>
                    <span className={`block text-[15px] sm:text-base font-semibold leading-snug ${isActive ? 'text-white' : 'text-neutral-900'}`}>
                      {exp.role}
                    </span>
                    <span className={`block text-sm mt-0.5 ${isActive ? 'text-neutral-400' : 'text-neutral-500'}`}>
                      {exp.company}
                    </span>
                  </span>
                  {/* timer bar: fills up until the next role is shown */}
                  {isActive && count > 1 && (
                    <span className="absolute left-5 right-5 bottom-2 h-0.5 rounded-full bg-white/10 overflow-hidden">
                      <motion.span
                        key={`${active}-${running}`}
                        className="block h-full bg-primary-400 origin-left"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: running ? 1 : 0 }}
                        transition={{ duration: running ? ROTATE_MS / 1000 : 0.2, ease: 'linear' }}
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-3xl bg-white border border-neutral-100 shadow-soft px-6 py-7 sm:p-10"
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-5 mb-5 pb-5 border-b border-neutral-100 sm:pb-0 sm:border-0 sm:mb-8">
                  <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-glow flex-shrink-0">
                    <Briefcase size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl sm:text-3xl font-bold text-neutral-900 leading-snug mb-2">{current.role}</h3>
                    <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 sm:gap-y-2 text-neutral-600">
                      <span className="w-full sm:w-auto font-semibold text-neutral-800">{current.company}</span>
                      {current.location && (
                        <span className="inline-flex items-center gap-1.5 text-sm">
                          <MapPin size={15} className="text-neutral-400" />
                          {current.location}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5 text-sm">
                        <CalendarDays size={15} className="text-neutral-400" />
                        {current.start_date} — {current.end_date || 'Present'}
                      </span>
                    </div>
                  </div>
                </div>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  {current.bullet_points.map((point, i) => (
                    <motion.li
                      key={point}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 + i * 0.06 }}
                      className="flex items-start gap-3 sm:rounded-2xl sm:bg-neutral-50 sm:border sm:border-neutral-100 sm:p-4 text-neutral-700 text-sm leading-relaxed"
                    >
                      <CheckCircle2 size={17} className="text-primary-600 mt-0.5 flex-shrink-0" />
                      <span>{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
