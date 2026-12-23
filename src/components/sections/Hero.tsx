import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ArrowDown } from 'lucide-react';
import { useProfile } from '../../hooks/usePortfolioData';
import { FIVERR_URL } from '../../lib/links';
import FiverrIcon from '../FiverrIcon';
import DotPortrait, { RevealButton } from '../DotPortrait';
import { PORTRAIT_MASK } from '../../lib/portraitBus';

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

// Rotates under the name in the hero headline.
const BUILD_WORDS = ['SaaS MVPs', 'Web Apps', 'Web Portals', 'AI-Powered Tools', 'Websites'];

const HERO_ROLE = 'Full-Stack Web Developer · SaaS MVP Builder';
const HERO_SUMMARY =
  'I turn ideas into fast, modern web products: SaaS MVPs on Supabase, web apps, portals and AI-powered features, built end to end with React, Next.js and TypeScript.';


function RotatingWord() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % BUILD_WORDS.length), 2400);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative block h-[1.25em] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={BUILD_WORDS[index]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="block leading-[1.25em] bg-gradient-to-r from-primary-300 via-primary-400 to-primary-200 bg-clip-text text-transparent whitespace-nowrap"
        >
          {BUILD_WORDS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Hero() {
  const { profile } = useProfile();

  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [reducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // Only load the scroll-scrub video on desktop: phones never download it.
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const showScrub = isDesktop && !videoFailed && !reducedMotion;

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
        className={`flex items-center pt-16 relative overflow-hidden bg-ink-950 ${
          showScrub ? 'lg:sticky lg:top-0 lg:h-screen lg:min-h-0' : ''
        }`}
      >
        {/* Background layers */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-950 to-ink-950" />
        <div className="absolute inset-0 bg-grid-pattern bg-grid bg-grid-fade opacity-40" />
        <div className="hidden md:block absolute top-0 right-0 w-[560px] h-[560px] bg-primary-500/20 rounded-full blur-[110px] -translate-y-1/3 translate-x-1/4 animate-float" />
        <div className="hidden md:block absolute bottom-0 left-0 w-[420px] h-[420px] bg-primary-400/10 rounded-full blur-[100px] translate-y-1/4 -translate-x-1/4 animate-float-delayed" />

        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-14 sm:pb-20 lg:pt-12 lg:pb-16 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-center">
            {/* Text column */}
            <div className="text-left sm:text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-3 rounded-2xl bg-white/5 border border-white/10 pl-2 pr-4 py-2 mb-6 sm:mb-7"
              >
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center font-display font-bold text-white text-sm">
                  MU
                </span>
                <span className="text-left leading-tight">
                  <span className="block text-sm font-semibold text-white">{profile?.full_name || 'Muhammad Usman'}</span>
                  <span className="flex items-center gap-1.5 text-xs text-primary-300 mt-0.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-400" />
                    </span>
                    Available for freelance web projects
                  </span>
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-[2.15rem] sm:text-5xl lg:text-[3.4rem] font-bold text-white mb-4 sm:mb-5 leading-[1.12]"
              >
                <span className="block text-xl sm:text-3xl lg:text-[2rem] font-semibold text-neutral-300 mb-2">
                  Hi, I&apos;m {profile?.full_name || 'Muhammad Usman'}. I build
                </span>
                <RotatingWord />
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-sm sm:text-lg text-primary-300 font-medium mb-4 sm:mb-5"
              >
                {HERO_ROLE}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-[15px] sm:text-lg text-neutral-400 max-w-xl sm:mx-auto lg:mx-0 mb-7 sm:mb-8 leading-relaxed"
              >
                {HERO_SUMMARY}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:justify-center lg:justify-start sm:gap-4"
              >
                <a href={FIVERR_URL} target="_blank" rel="noopener noreferrer" className="btn-primary col-span-2">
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

            </div>

            {/* Photo / video column */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex flex-col items-center justify-center"
            >
              <div className="relative w-[19rem] h-[22rem] sm:w-[20rem] sm:h-[23rem] lg:w-[26rem] lg:h-[30rem]">
                {/* soft glow behind the portrait, no frame */}
                <div className="absolute inset-[15%] rounded-full bg-primary-500/20 blur-3xl pointer-events-none" />
                <div className="absolute inset-0" style={{ WebkitMaskImage: PORTRAIT_MASK, maskImage: PORTRAIT_MASK }}>
                  {profile?.avatar_url ? (
                    <div className={`absolute inset-0 ${showScrub ? 'lg:hidden' : ''}`}>
                      <DotPortrait src={profile.avatar_url} alt={profile.full_name} revealed={revealed} />
                    </div>
                  ) : (
                    <div
                      className={`absolute inset-0 w-full h-full flex items-center justify-center text-8xl font-display font-bold text-primary-400 ${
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
              </div>

              <p className="relative -mt-14 text-center font-display text-lg sm:text-xl lg:text-[1.65rem] font-bold text-white whitespace-nowrap">
                The person behind <span className="text-primary-300">your next launch</span>
              </p>
              {profile?.avatar_url && !showScrub && (
                <div className="relative mt-3">
                  <RevealButton revealed={revealed} onToggle={() => setRevealed((v) => !v)} />
                </div>
              )}
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="hidden sm:block absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20"
        >
          <button
            onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-neutral-500 hover:text-primary-400 transition-colors animate-bounce"
            aria-label="Scroll to services"
          >
            <ArrowDown size={22} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
