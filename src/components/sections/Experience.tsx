import { motion } from 'framer-motion';
import { Briefcase, MapPin, ChevronRight } from 'lucide-react';
import { useExperience } from '../../hooks/usePortfolioData';
import SectionHeading from '../SectionHeading';

function Experience() {
  const { experience, loading } = useExperience();

  if (loading) {
    return (
      <section id="experience" className="py-24 bg-neutral-50">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">Loading experience...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="experience" className="py-24 bg-neutral-50">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Career Path"
          title="Work Experience"
          subtitle="Building professional expertise through hands-on industry experience."
        />

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-300 via-neutral-200 to-transparent -translate-x-1/2 hidden sm:block" />

          <div className="space-y-14">
            {experience.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-4 md:gap-12 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="absolute left-8 md:left-1/2 top-0 w-9 h-9 rounded-full bg-white border-2 border-primary-500 flex items-center justify-center -translate-x-1/2 shadow-soft hidden sm:flex z-10">
                  <Briefcase size={15} className="text-primary-600" />
                </div>

                <div
                  className={`flex-1 ${
                    index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'
                  }`}
                >
                  <div className="ml-12 sm:ml-0">
                    <div className={`flex items-center gap-2 mb-2 justify-start ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-50 text-xs font-semibold text-primary-700 border border-primary-100">
                        {exp.start_date} — {exp.end_date || 'Present'}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-neutral-900 mb-1">
                      {exp.role}
                    </h3>
                    <div className={`flex flex-wrap items-center gap-1 text-neutral-600 mb-4 justify-start ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                      <span className="font-medium">{exp.company}</span>
                      {exp.location && (
                        <>
                          <span className="mx-1">•</span>
                          <MapPin size={14} className="text-neutral-400" />
                          <span>{exp.location}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex-1 ml-12 sm:ml-auto md:ml-0">
                  <div
                    className={`card p-6 hover:-translate-y-1 ${
                      index % 2 === 0 ? 'md:ml-12' : 'md:mr-12'
                    }`}
                  >
                    <ul className="space-y-2.5">
                      {exp.bullet_points.map((point, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-neutral-600 text-sm leading-relaxed"
                        >
                          <ChevronRight
                            size={16}
                            className="text-primary-500 mt-0.5 flex-shrink-0"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
