import { motion } from 'framer-motion';
import { Download, Linkedin, Github, Instagram, Facebook, ArrowDown } from 'lucide-react';
import { useProfile } from '../../hooks/usePortfolioData';

function Hero() {
  const { profile } = useProfile();

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-16 relative overflow-hidden bg-neutral-50"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-100 rounded-full blur-3xl opacity-40 -translate-y-1/3 translate-x-1/4" />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Text column */}
          <div className="lg:col-span-3 text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-700 text-sm font-medium border border-primary-200 mb-6"
            >
              Available for freelance work
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-neutral-900 mb-4 leading-tight"
            >
              Hi, I'm {profile?.full_name || 'Muhammad Usman'}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-primary-600 font-medium mb-6"
            >
              {profile?.role_title || 'Web Developer | IT Support Specialist'}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg text-neutral-600 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              {profile?.summary || 'A dedicated IT professional and web developer with hands-on experience in providing technical support, systems administration, and building modern web applications.'}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8"
            >
              <button onClick={scrollToContact} className="btn-primary">
                Contact Me
              </button>
              {profile?.cv_url && (
                <a href={profile.cv_url} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <Download size={18} className="mr-2" />
                  Download CV
                </a>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex justify-center lg:justify-start gap-3"
            >
              {profile?.linkedin_url && (
                <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white shadow-sm border border-neutral-200 text-neutral-600 hover:text-primary-600 hover:border-primary-300 transition-all">
                  <Linkedin size={18} />
                </a>
              )}
              {profile?.github_url && (
                <a href={profile.github_url} target="_blank" rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white shadow-sm border border-neutral-200 text-neutral-600 hover:text-primary-600 hover:border-primary-300 transition-all">
                  <Github size={18} />
                </a>
              )}
              {profile?.instagram_url && (
                <a href={profile.instagram_url} target="_blank" rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white shadow-sm border border-neutral-200 text-neutral-600 hover:text-primary-600 hover:border-primary-300 transition-all">
                  <Instagram size={18} />
                </a>
              )}
              {profile?.facebook_url && (
                <a href={profile.facebook_url} target="_blank" rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white shadow-sm border border-neutral-200 text-neutral-600 hover:text-primary-600 hover:border-primary-300 transition-all">
                  <Facebook size={18} />
                </a>
              )}
            </motion.div>
          </div>

          {/* Photo column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-2 flex justify-center"
          >
            <div className="relative">
              <div className="absolute -inset-4 border-2 border-primary-200 rounded-3xl -z-10" />
              <div className="w-64 h-72 sm:w-72 sm:h-80 rounded-3xl bg-neutral-200 overflow-hidden shadow-xl">
                {profile?.avatar_url ? (
                  <img src={profile.avatar_url} alt={profile.full_name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-6xl font-bold text-primary-600">
                    {profile?.full_name?.charAt(0) || 'M'}
                  </div>
                )}
              </div>
            </div>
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
          onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
          className="text-neutral-400 hover:text-primary-600 transition-colors animate-bounce"
        >
          <ArrowDown size={24} />
        </button>
      </motion.div>
    </section>
  );
}

export default Hero;