import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { useEducation } from '../../hooks/usePortfolioData';
import SectionHeading from '../SectionHeading';

function Education() {
  const { education, loading } = useEducation();

  if (loading) {
    return (
      <section id="education" className="py-24 bg-white">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">Loading education...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="education" className="py-24 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Background"
          title="Education"
          subtitle="Building a strong foundation through formal education."
        />

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-primary-300 via-neutral-200 to-transparent transform -translate-x-1/2 hidden sm:block" />

            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex items-start gap-4"
                >
                  <div className="absolute left-5 w-10 h-10 rounded-full bg-white border-2 border-primary-500 flex items-center justify-center transform -translate-x-1/2 shadow-soft hidden sm:flex z-10">
                    <GraduationCap size={17} className="text-primary-600" />
                  </div>

                  <div className="flex-1 ml-8 sm:ml-14 card p-6 hover:-translate-y-1">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-50 text-xs font-semibold text-primary-700 border border-primary-100 mb-3">
                      {edu.start_date} — {edu.end_date || 'Present'}
                    </span>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-neutral-600">{edu.institution}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
