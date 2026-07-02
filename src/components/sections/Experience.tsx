import { motion } from 'framer-motion';
import { Briefcase, MapPin, ChevronRight } from 'lucide-react';
import { useExperience } from '../../hooks/usePortfolioData';

function Experience() {
  const { experience, loading } = useExperience();

  if (loading) {
    return (
      <section id="experience" className="py-20 bg-neutral-50">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">Loading experience...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="experience" className="py-20 bg-neutral-50">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle mx-auto">
            Building professional expertise through hands-on industry experience.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-neutral-200 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-12">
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
                <div className="absolute left-8 md:left-1/2 top-0 w-4 h-4 rounded-full bg-primary-600 ring-4 ring-primary-100 -translate-x-1/2 hidden sm:block" />

                <div
                  className={`flex-1 ${
                    index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'
                  }`}
                >
                  <div className="ml-12 sm:ml-0">
                    <div className="flex items-center gap-2 mb-1 sm:justify-start md:justify-end">
                      <Briefcase size={16} className="text-primary-600" />
                      <span className="text-sm font-medium text-primary-600">
                        {exp.start_date} - {exp.end_date || 'Present'}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-neutral-900 mb-1">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-1 text-neutral-600 mb-4 sm:justify-start md:justify-end">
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
                    className={`card p-6 ${
                      index % 2 === 0 ? 'md:ml-12' : 'md:mr-12'
                    }`}
                  >
                    <ul className="space-y-2">
                      {exp.bullet_points.map((point, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-neutral-600 text-sm"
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
