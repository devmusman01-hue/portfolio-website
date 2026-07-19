import { Github, Linkedin, Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import { useProfile } from '../hooks/usePortfolioData';

function Footer() {
  const { profile } = useProfile();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">{profile?.full_name || 'Muhammad Usman'}</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Web Developer & IT Support Specialist building modern web applications and providing comprehensive IT solutions.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {['About', 'Projects', 'Skills', 'Experience', 'Contact'].map((link) => (
                <button
                  key={link}
                  onClick={() => {
                    const element = document.querySelector(`#${link.toLowerCase()}`);
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="block text-neutral-400 hover:text-primary-400 text-sm transition-colors"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-neutral-400">
                <Mail size={16} className="text-primary-400" />
                <span>{profile?.email || 'usmananees040@gmail.com'}</span>
              </div>
              <div className="flex items-center gap-3 text-neutral-400">
                <Phone size={16} className="text-primary-400" />
                <span>{profile?.phone || '0330 600 7684'}</span>
              </div>
              <div className="flex items-center gap-3 text-neutral-400">
                <MapPin size={16} className="text-primary-400" />
                <span>{profile?.location || 'Kot Addu, Pakistan'}</span>
              </div>
            </div>

            <div className="flex gap-4 mt-4">
              {profile?.linkedin_url && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-primary-400 transition-colors"
                >
                  <Linkedin size={20} />
                </a>
              )}
              {profile?.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-primary-400 transition-colors"
                >
                  <Github size={20} />
                </a>
              )}
              {profile?.instagram_url && (
                <a
                  href={profile.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-primary-400 transition-colors"
                >
                  <Instagram size={20} />
                </a>
              )}
              {profile?.facebook_url && (
                <a
                  href={profile.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-primary-400 transition-colors"
                >
                  <Facebook size={20} />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-8 pt-8 text-center text-neutral-500 text-sm">
          <p>&copy; {currentYear} Muhammad Usman. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;