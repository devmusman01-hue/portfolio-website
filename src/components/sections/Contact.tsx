import { motion } from 'framer-motion';
import { Mail, ArrowUpRight } from 'lucide-react';
import { useProfile } from '../../hooks/usePortfolioData';
import FiverrIcon from '../FiverrIcon';
import LinkedInIcon from '../LinkedInIcon';
import { FIVERR_URL } from '../../lib/links';

function Contact() {
  const { profile } = useProfile();
  const email = profile?.email || 'usmananees040@gmail.com';
  const linkedin = profile?.linkedin_url;

  return (
    <section id="contact" className="relative py-16 sm:py-24 bg-neutral-50">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary-600 via-primary-700 to-ink-900 text-white px-6 py-10 sm:px-12 sm:py-16 lg:px-16 shadow-soft-lg"
        >
          {/* dot pattern in the corner */}
          <div
            className="absolute right-0 top-0 w-40 h-48 sm:w-96 sm:h-80 opacity-20 sm:opacity-30 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.9) 1.5px, transparent 1.6px)',
              backgroundSize: '22px 22px',
              WebkitMaskImage: 'linear-gradient(225deg, #000 30%, transparent 75%)',
              maskImage: 'linear-gradient(225deg, #000 30%, transparent 75%)',
            }}
          />
          {/* drifting glow */}
          <motion.div
            className="absolute -bottom-32 -left-24 w-80 h-80 rounded-full bg-primary-400/30 blur-3xl pointer-events-none"
            animate={{ x: [0, 120, 0], y: [0, -40, 0], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -top-24 right-1/4 w-72 h-72 rounded-full bg-teal-300/20 blur-3xl pointer-events-none"
            animate={{ x: [0, -90, 0], y: [0, 30, 0], opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* light sweep that passes across the card every few seconds */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-y-0 -left-1/3 w-1/3 pointer-events-none"
            style={{
              background: 'linear-gradient(100deg, transparent 0%, rgba(255,255,255,0.22) 40%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.22) 60%, transparent 100%)',
              skewX: -18,
            }}
            initial={{ x: '0%' }}
            animate={{ x: ['0%', '450%'] }}
            transition={{ duration: 2.2, ease: 'easeInOut', repeat: Infinity, repeatDelay: 3.5 }}
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-10 bg-primary-200" />
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-primary-100">Get In Touch</span>
              </div>
              <h2 className="text-[2rem] leading-[1.1] sm:text-5xl lg:text-6xl font-bold text-white mb-5">
                Let&apos;s work together
              </h2>
              <p className="text-[15px] sm:text-lg text-primary-50/90 leading-relaxed max-w-xl">
                Have a product idea or a web project in mind? Tell me about it and I&apos;ll help you build it.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-white text-ink-950 px-5 py-4 font-semibold shadow-soft-lg hover:-translate-y-0.5 transition-transform"
                >
                  <span className="flex items-center gap-3">
                    <LinkedInIcon size={36} />
                    Connect on LinkedIn
                  </span>
                  <ArrowUpRight size={18} className="text-neutral-400 group-hover:text-ink-950 transition-colors" />
                </a>
              )}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`mailto:${email}`}
                  className="flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-white/40 hover:bg-white/10 px-3 sm:px-4 py-3.5 text-sm font-semibold transition-colors"
                >
                  <Mail size={17} />
                  Email me
                </a>
                <a
                  href={FIVERR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-white/40 hover:bg-white/10 px-3 sm:px-4 py-3.5 text-sm font-semibold transition-colors"
                >
                  <FiverrIcon size={18} />
                  Hire on Fiverr
                </a>
              </div>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
