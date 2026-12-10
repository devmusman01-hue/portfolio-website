import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Linkedin, Github, Instagram, Facebook, ArrowDown, MapPin, Sparkles } from 'lucide-react';
import { useProfile } from '../../hooks/usePortfolioData';
import { FIVERR_URL } from '../../lib/links';
import FiverrIcon from '../FiverrIcon';

// Drop your scroll-scrub video here: public/videos/hero-scrub.mp4
// (see public/videos/README.md for shooting/export specs)
// Until that file exists, the Hero quietly falls back to the profile photo -
// nothing breaks in the meantime.
const HERO_VIDEO_SRC = '/videos/hero-scrub.mp4';

// How much extra scroll distance (in viewport heights) the Hero section
// reserves for the video to scrub through before it releases and the page
// continues to About. 2.2 = roughly 1.2 extra screens of scrolling.
// Lower this if the hero feels like it takes too long to scroll past.
const PIN_HEIGHT_VH = 220;

function Hero() {
  const { profile } = useProfile();

  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [reducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const showScrub = !videoFailed && !reducedMotion;

  // Drive the video's currentTime from scroll position instead of letting it
  // play normally: as the (pinned) Hero section scrolls through its extra
  // height, we map that progress (0-1) onto the video's duration, so the
  // clip finishes exactly when the Hero's scroll room runs out.
  useEffect(() => {
    if (!showScrub) return;

    let rafId: number;
    const tick = () => {
      const section = sectionRef.current;
      const video = videoRef.current;
      if (section && video && video.duration && !Number.isNaN(video.duration)) {
        const rect = section.getBoundingClientRect();
        const scrollableDistance = rect.height - window.innerHeight;
        const scrolled = -rect.top;
        const progress =
          scrollableDistance > 0 ? Math.min(Math.max(scrolled / scrollableDistance, 0), 1) : 0;
        const target = progress * video.duration;
        if (Math.abs(video.currentTime - target) > 0.03) {
          video.currentTime = target;
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [showScrub, videoReady]);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative"
      style={showScrub ? { height: `${PIN_HEIGHT_VH}vh` } : undefined}
    >
      <div
        className={`min-h-screen flex items-center pt-16 relative overflow-hidden bg-ink-950 ${
          showScrub ? 'lg:sticky lg:top-0 lg:h-screen lg:min-h-0' : ''
        }`}
      >
        {/* Background layers */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-950 to-ink-950" />
        <div className="absolute inset-0 bg-grid-pattern bg-grid bg-grid-fade opacity-40" />
        <div className="absolute top-0 right-0 w-[560px] h-[560px] bg-primary-500/20 rounded-full blur-[110px] -translate-y-1/3 translate-x-1/4 animate-float" />
        <div className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-primary-400/10 rounded-full blur-[100px] translate-y-1/4 -translate-x-1/4 animate-float-delayed" />

        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            {/* Text column */}
            <div className="lg:col-span-3 text-center lg:text-left">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 text-primary-300 text-sm font-medium border border-white/10 mb-7"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-400" />
                </span>
                Available for freelance work
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-[3.6rem] font-bold text-white mb-4 leading-[1.1]"
              >
                Hi, I&apos;m{' '}
                <span className="bg-gradient-to-r from-primary-300 via-primary-400 to-primary-200 bg-clip-text text-transparent">
                  {profile?.full_name || 'Muhammad Usman'}
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-xl text-primary-300 font-medium mb-6"
              >
                {profile?.role_title || 'Web Developer | IT Support Specialist'}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-lg text-neutral-400 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
              >
                {profile?.summary || 'A dedicated IT professional and web developer with hands-on experience in providing technical support, systems administration, and building modern web applications.'}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-wrap justify-center lg:justify-start gap-4 mb-9"
              >
                <a href={FIVERR_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <FiverrIcon size={20} className="mr-1.5" />
                  Hire Me on Fiverr
                </a>
                <button onClick={scrollToContact} className="btn-ghost-dark">
                  Contact Me
                </button>
                {profile?.cv_url && (
                  <a href={profile.cv_url} target="_blank" rel="noopener noreferrer" className="btn-ghost-dark">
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
                    className="p-2.5 rounded-full bg-white/5 border border-white/10 text-neutral-300 hover:text-primary-300 hover:border-primary-400/40 hover:bg-white/10 transition-all">
                    <Linkedin size={18} />
                  </a>
                )}
                {profile?.github_url && (
                  <a href={profile.github_url} target="_blank" rel="noopener noreferrer"
                    className="p-2.5 rounded-full bg-white/5 border border-white/10 text-neutral-300 hover:text-primary-300 hover:border-primary-400/40 hover:bg-white/10 transition-all">
                    <Github size={18} />
                  </a>
                )}
                {profile?.instagram_url && (
                  <a href={profile.instagram_url} target="_blank" rel="noopener noreferrer"
                    className="p-2.5 rounded-full bg-white/5 border border-white/10 text-neutral-300 hover:text-primary-300 hover:border-primary-400/40 hover:bg-white/10 transition-all">
                    <Instagram size={18} />
                  </a>
                )}
                {profile?.facebook_url && (
                  <a href={profile.facebook_url} target="_blank" rel="noopener noreferrer"
                    className="p-2.5 rounded-full bg-white/5 border border-white/10 text-neutral-300 hover:text-primary-300 hover:border-primary-400/40 hover:bg-white/10 transition-all">
                    <Facebook size={18} />
                  </a>
                )}
              </motion.div>
            </div>

            {/* Photo / video column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-2 flex justify-center px-6 sm:px-10 lg:px-0"
            >
              <motion.div
                whileHover={{ rotate: -1, scale: 1.015 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="relative"
              >
                <div className="absolute -inset-4 bg-gradient-to-br from-primary-400/40 via-primary-500/10 to-transparent rounded-[2rem] -z-10 blur-sm" />
                <div className="absolute -inset-px border border-white/10 rounded-[1.75rem] -z-10" />
                <div className="relative w-60 h-64 sm:w-72 sm:h-80 lg:w-80 lg:h-[26rem] rounded-[1.75rem] bg-ink-800 overflow-hidden shadow-soft-lg ring-1 ring-white/10">
                  {profile?.avatar_url ? (
                    <img
                      src={profile.avatar_url}
                      alt={profile.full_name}
                      className={`absolute inset-0 w-full h-full object-cover ${showScrub ? 'lg:hidden' : ''}`}
                    />
                  ) : (
                    <div
                      className={`absolute inset-0 w-full h-full flex items-center justify-center text-6xl font-display font-bold text-primary-400 ${
                        showScrub ? 'lg:hidden' : ''
                      }`}
                    >
                      {profile?.full_name?.charAt(0) || 'M'}
                    </div>
                  )}

                  {showScrub && (
                    <video
                      ref={videoRef}
                      src={HERO_VIDEO_SRC}
                      muted
                      playsInline
                      preload="auto"
                      onLoadedMetadata={() => setVideoReady(true)}
                      onError={() => setVideoFailed(true)}
                      className="hidden lg:block absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                </div>

                {profile?.location && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                    className="absolute -bottom-4 left-1 sm:-left-8 flex items-center gap-2 sm:gap-2.5 bg-white/95 backdrop-blur rounded-xl shadow-soft-lg px-3 py-2.5 sm:px-4 sm:py-3 border border-white/50 max-w-[calc(100%-0.5rem)] z-10"
                  >
                    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                      <MapPin size={14} className="text-primary-600" />
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-neutral-800 whitespace-nowrap truncate">{profile.location}</span>
                  </motion.div>
                )}

                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.85 }}
                  className="absolute -top-3 right-1 sm:-right-6 flex items-center gap-1.5 sm:gap-2 bg-primary-600 text-white rounded-xl shadow-glow px-3 py-2 sm:px-3.5 sm:py-2.5 z-10"
                >
                  <Sparkles size={14} className="flex-shrink-0" />
                  <span className="text-xs font-semibold whitespace-nowrap">Open to work</span>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20"
        >
          <button
            onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-neutral-500 hover:text-primary-400 transition-colors animate-bounce"
            aria-label="Scroll to About"
          >
            <ArrowDown size={22} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
