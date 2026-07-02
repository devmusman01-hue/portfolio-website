import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { useEducation } from '../../hooks/usePortfolioData';

function Education() {
  const { education, loading } = useEducation();

  if (loading) {
    return (
      <section id="education" className="py-20 bg-white">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">Loading education...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle mx-auto">
            Building a strong foundation through formal education.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-neutral-200 transform -translate-x-1/2 hidden sm:block" />

            <div className="space-y-8">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex items-start gap-4"
                >
                  <div className="absolute left-4 w-3 h-3 rounded-full bg-primary-600 ring-4 ring-primary-100 transform -translate-x-1/2 hidden sm:block" />

                  <div className="flex-1 ml-8 sm:ml-12 card p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <GraduationCap size={18} className="text-primary-600" />
                      <span className="text-sm font-medium text-primary-600">
                        {edu.start_date} - {edu.end_date || 'Present'}
                      </span>
                    </div>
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
