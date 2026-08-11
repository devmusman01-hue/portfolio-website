import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { useCertifications } from '../../hooks/usePortfolioData';
import SectionHeading from '../SectionHeading';

function Certifications() {
  const { certifications, loading } = useCertifications();

  if (loading) {
    return (
      <section id="certifications" className="py-24 bg-neutral-50">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          Loading certifications...
        </div>
      </section>
    );
  }

  return (
    <section id="certifications" className="py-24 bg-neutral-50">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          subtitle="Professional certifications demonstrating specialized expertise and commitment to continuous learning."
        />

        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="card flex items-start gap-4 p-5 hover:-translate-y-1 hover:border-primary-200"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center flex-shrink-0 shadow-glow">
                <Award size={22} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-neutral-900 mb-0.5">{cert.title}</h3>
                <p className="text-sm text-neutral-500 mb-2">{cert.provider}</p>
                {cert.start_date && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-50 text-xs font-semibold text-primary-700 border border-primary-100">
                    {cert.start_date}{cert.end_date && ` – ${cert.end_date}`}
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
