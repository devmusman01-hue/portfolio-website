import { Github, Linkedin, Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import FiverrIcon from './FiverrIcon';
import { FIVERR_URL } from '../lib/links';
import { useProfile } from '../hooks/usePortfolioData';

function getInitials(name?: string | null) {
  if (!name) return 'MU';
  const parts = name.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join('');
}

function Footer() {
  const { profile } = useProfile();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-ink-950 text-white">
      <div className="h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 text-white flex items-center justify-center font-display font-bold text-sm shadow-glow">
                {getInitials(profile?.full_name)}
              </span>
              <h3 className="text-lg font-semibold text-white">{profile?.full_name || 'Muhammad Usman'}</h3>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Full-stack web developer building SaaS MVPs, web apps, portals and AI-powered products with React, Next.js and Supabase.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-neutral-300 uppercase tracking-wider mb-4">Quick Links</h4>
            <div className="space-y-2.5">
              {['Services', 'Projects', 'Stack', 'Experience', 'Contact'].map((link) => (
                <button
                  key={link}
                  onClick={() => {
                    const element = document.querySelector(`#${link.toLowerCase()}`);
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="block text-neutral-400 hover:text-primary-300 text-sm transition-colors"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-neutral-300 uppercase tracking-wider mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-neutral-400">
                <Mail size={16} className="text-primary-400 flex-shrink-0" />
                <span className="break-all">{profile?.email || 'usmananees040@gmail.com'}</span>
              </div>
              <div className="flex items-center gap-3 text-neutral-400">
                <Phone size={16} className="text-primary-400 flex-shrink-0" />
                <span>{profile?.phone || '0330 600 7684'}</span>
              </div>
              <div className="flex items-center gap-3 text-neutral-400">
                <MapPin size={16} className="text-primary-400 flex-shrink-0" />
                <span>{profile?.location || 'Kot Addu, Pakistan'}</span>
              </div>
            </div>

            <div className="flex gap-3 mt-5">
              {profile?.linkedin_url && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-primary-300 hover:border-primary-400/40 transition-all"
                >
                  <Linkedin size={16} />
                </a>
              )}
              {profile?.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-primary-300 hover:border-primary-400/40 transition-all"
                >
                  <Github size={16} />
                </a>
              )}
              {profile?.instagram_url && (
                <a
                  href={profile.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-primary-300 hover:border-primary-400/40 transition-all"
                >
                  <Instagram size={16} />
                </a>
              )}
              {profile?.facebook_url && (
                <a
                  href={profile.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-primary-300 hover:border-primary-400/40 transition-all"
                >
                  <Facebook size={16} />
                </a>
              )}
              <a
                href={FIVERR_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hire me on Fiverr"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-primary-300 hover:border-primary-400/40 transition-all"
              >
                <FiverrIcon size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-8 text-center text-neutral-500 text-sm">
          <p>&copy; {currentYear} {profile?.full_name || 'Muhammad Usman'}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
