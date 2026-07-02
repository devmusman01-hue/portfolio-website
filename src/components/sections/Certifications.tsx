import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { useCertifications } from '../../hooks/usePortfolioData';

function Certifications() {
  const { certifications, loading } = useCertifications();

  if (loading) {
    return (
      <section id="certifications" className="py-20 bg-neutral-50">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          Loading certifications...
        </div>
      </section>
    );
  }

  return (
    <section id="certifications" className="py-20 bg-neutral-50">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle mx-auto">
            Professional certifications demonstrating specialized expertise and commitment to continuous learning.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center gap-5 bg-white rounded-xl border border-neutral-100 shadow-sm p-5 hover:shadow-md hover:border-primary-200 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-primary-600 flex items-center justify-center flex-shrink-0">
                <Award size={22} className="text-white" />
              </div>
              <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <div>
                  <h3 className="text-base font-semibold text-neutral-900">{cert.title}</h3>
                  <p className="text-sm text-neutral-500">{cert.provider}</p>
                </div>
                {cert.start_date && (
                  <span className="text-sm font-medium text-primary-600 whitespace-nowrap">
                    {cert.start_date}{cert.end_date && ` - ${cert.end_date}`}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;