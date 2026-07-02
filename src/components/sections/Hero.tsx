import { motion } from 'framer-motion';
import { Download, Linkedin, Github, Instagram, ArrowDown } from 'lucide-react';
import { useProfile } from '../../hooks/usePortfolioData';

function Hero() {
  const { profile } = useProfile();

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-neutral-50" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-primary-400 to-primary-600 p-1 shadow-xl">
              <div className="w-full h-full rounded-full bg-neutral-200 overflow-hidden flex items-center justify-center">
                {profile?.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt={profile.full_name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-5xl font-bold text-primary-600">
                    {profile?.full_name?.charAt(0) || 'M'}
                  </span>
                )}
              </div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 mb-4"
          >
            {profile?.full_name || 'Muhammad Usman'}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl sm:text-2xl text-primary-600 font-medium mb-6"
          >
            {profile?.role_title || 'Web Developer | IT Support Specialist'}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg text-neutral-600 max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            {profile?.summary || 'A dedicated IT professional and web developer with hands-on experience in providing technical support, systems administration, and building modern web applications.'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 mb-8"
          >
            <button onClick={scrollToContact} className="btn-primary">
              Contact Me
            </button>
            {profile?.cv_url && (
              <a
                href={profile.cv_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <Download size={18} className="mr-2" />
                Download CV
              </a>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex justify-center gap-4"
          >
            {profile?.linkedin_url && (
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white shadow-md text-neutral-600 hover:text-primary-600 hover:shadow-lg transition-all duration-200"
              >
                <Linkedin size={20} />
              </a>
            )}
            {profile?.github_url && (
              <a
                href={profile.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white shadow-md text-neutral-600 hover:text-primary-600 hover:shadow-lg transition-all duration-200"
              >
                <Github size={20} />
              </a>
            )}
            {profile?.instagram_url && (
              <a
                href={profile.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white shadow-md text-neutral-600 hover:text-primary-600 hover:shadow-lg transition-all duration-200"
              >
                <Instagram size={20} />
              </a>
            )}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <button
          onClick={() => {
            const element = document.querySelector('#about');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
          }}
          className="text-neutral-400 hover:text-primary-600 transition-colors animate-bounce"
        >
          <ArrowDown size={24} />
        </button>
      </motion.div>
    </section>
  );
}

export default Hero;
