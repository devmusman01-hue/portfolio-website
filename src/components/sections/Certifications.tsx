import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { useCertifications } from '../../hooks/usePortfolioData';

function Certifications() {
  const { certifications, loading } = useCertifications();

  if (loading) {
    return (
      <section id="certifications" className="py-20 bg-neutral-50">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">Loading certifications...</div>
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
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle mx-auto">
            Professional certifications demonstrating specialized expertise and commitment to continuous learning.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card p-6 group hover:border-primary-200"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-100 transition-colors">
                  <Award size={24} className="text-primary-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-neutral-600 mb-2">{cert.provider}</p>
                  {cert.start_date && (
                    <p className="text-sm text-primary-600 font-medium">
                      {cert.start_date}
                      {cert.end_date && ` - ${cert.end_date}`}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
