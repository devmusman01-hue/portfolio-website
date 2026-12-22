import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useProfile } from '../hooks/usePortfolioData';
import { FIVERR_URL } from '../lib/links';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Stack', href: '#stack' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

function getInitials(name?: string | null) {
  if (!name) return 'MU';
  const parts = name.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join('');
}

function Navbar() {
  const { profile } = useProfile();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  // The Hero section behind the navbar is a dark background, so before the
  // user scrolls (transparent navbar) we need light text; once the navbar
  // gets its own white/blurred backing, we switch to dark text.
  const solid = scrolled || isOpen;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid
          ? 'bg-white/90 backdrop-blur-md shadow-soft border-b border-neutral-100'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-[4.5rem]">
          <Link to="/" className="flex items-center gap-2.5 group">
            <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 text-white flex items-center justify-center font-display font-bold text-sm shadow-glow group-hover:scale-105 transition-transform">
              {getInitials(profile?.full_name)}
            </span>
            <span
              className={`font-display text-lg font-semibold transition-colors hidden sm:block ${
                solid ? 'text-neutral-900 group-hover:text-primary-600' : 'text-white group-hover:text-primary-300'
              }`}
            >
              {profile?.full_name?.split(' ')[0] || 'Muhammad'}
              <span className={solid ? 'text-primary-600' : 'text-primary-400'}>.</span>
            </span>
          </Link>

          <div
            className={`hidden md:flex items-center gap-1 rounded-full px-1.5 py-1.5 border transition-colors duration-300 ${
              solid ? 'bg-white/60 border-neutral-100' : 'bg-white/10 border-white/15 backdrop-blur-sm'
            }`}
          >
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className={`px-4 py-1.5 text-sm font-medium transition-colors rounded-full ${
                  solid
                    ? 'text-neutral-600 hover:text-primary-700 hover:bg-white'
                    : 'text-neutral-200 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <a href={FIVERR_URL} target="_blank" rel="noopener noreferrer" className="btn-primary !px-5 !py-2.5 text-sm">
              Hire Me
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              solid ? 'text-neutral-600 hover:bg-neutral-100' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-neutral-100"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="block w-full text-left px-4 py-3 text-base font-medium text-neutral-600 hover:text-primary-600 hover:bg-neutral-50 rounded-lg transition-colors"
                >
                  {link.name}
                </button>
              ))}
              <a
                href={FIVERR_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="btn-primary w-full mt-2"
              >
                Hire Me on Fiverr
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
