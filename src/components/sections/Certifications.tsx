import { motion } from 'framer-motion';
import { Award, GraduationCap, BadgeCheck } from 'lucide-react';
import { useCertifications, useEducation } from '../../hooks/usePortfolioData';
import SectionHeading from '../SectionHeading';

// "Credentials" section: certifications are the focus, with the university
// degree shown as one compact card alongside them.
function Certifications() {
  const { certifications, loading } = useCertifications();
  const { education } = useEducation();
  const degree = education[0];

  if (loading) {
    return (
      <section id="certifications" className="py-16 sm:py-24 bg-white">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center">Loading certifications...</div>
      </section>
    );
  }

  return (
    <section id="certifications" className="relative py-16 sm:py-24 bg-white overflow-hidden">
      <div className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Certified and always learning"
          subtitle="Formal training that backs up the work."
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6">
          {/* University */}
          {degree && (
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl bg-ink-950 text-white p-6 sm:p-8 overflow-hidden"
            >
              <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-25" />
              <motion.div
                className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary-500/30 rounded-full blur-[80px]"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div className="relative">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center mb-4 sm:mb-6">
                  <GraduationCap size={26} className="text-primary-300" />
                </div>
                <p className="eyebrow-dark mb-3">Education</p>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">{degree.degree}</h3>
                <p className="text-neutral-300 mb-5">{degree.institution}</p>
                <span className="inline-flex px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-primary-200">
                  {degree.start_date} — {degree.end_date || 'Present'}
                </span>
              </div>
            </motion.div>
          )}

          {/* Certifications */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 ${degree ? '' : 'lg:col-span-2'}`}>
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-3xl bg-white border border-neutral-200 p-5 sm:p-7 overflow-hidden shadow-soft hover:border-primary-300 hover:shadow-soft-lg transition-[border-color,box-shadow]"
              >
                {/* shine sweep on hover */}
                <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-primary-100/70 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000" />
                <div className="relative flex items-start justify-between mb-4 sm:mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-glow">
                    <Award size={22} className="text-white" />
                  </div>
                  <BadgeCheck size={22} className="text-primary-500" />
                </div>
                <h3 className="relative text-lg font-semibold text-neutral-900 mb-1">{cert.title}</h3>
                <p className="relative text-neutral-500 mb-4">{cert.provider}</p>
                {cert.start_date && (
                  <span className="relative inline-flex px-3 py-1 rounded-full bg-primary-50 text-xs font-semibold text-primary-700 border border-primary-100">
                    {cert.start_date}
                    {cert.end_date && ` – ${cert.end_date}`}
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Certifications;
