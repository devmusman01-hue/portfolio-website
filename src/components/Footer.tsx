import { Linkedin, Github, Mail, ArrowUp } from 'lucide-react';
import { FIVERR_URL } from '../lib/links';
import { useProfile, useProjects } from '../hooks/usePortfolioData';

function getInitials(name?: string | null) {
  if (!name) return 'MU';
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join('');
}

function scrollToId(id: string) {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  document.querySelector(`#${id}`)?.scrollIntoView({ behavior: 'smooth' });
}

type FooterLink = { label: string; to?: string; href?: string; onClick?: () => void; icon?: JSX.Element };

const linkClass =
  'group inline-flex items-center gap-2 max-w-full sm:whitespace-nowrap text-left text-[0.9rem] leading-snug text-ink-900 hover:text-primary-600 transition-colors';

function FooterItem({ item }: { item: FooterLink }) {
  const content = (
    <>
      {item.icon && <span className="shrink-0">{item.icon}</span>}
      <span className="whitespace-normal sm:whitespace-nowrap sm:truncate bg-gradient-to-r from-primary-500 to-primary-500 bg-[length:0%_1px] bg-left-bottom bg-no-repeat group-hover:bg-[length:100%_1px] transition-[background-size] duration-300">
        {item.label}
      </span>
    </>
  );
  if (item.href) {
    const external = item.href.startsWith('http');
    return (
      <a
        href={item.href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={linkClass}
      >
        {content}
      </a>
    );
  }
  return (
    <button type="button" onClick={item.onClick ?? (() => item.to && scrollToId(item.to))} className={linkClass}>
      {content}
    </button>
  );
}

function Footer() {
  const { profile } = useProfile();
  const { projects } = useProjects();
  const name = profile?.full_name || 'Muhammad Usman';
  const email = profile?.email || 'usmananees040@gmail.com';
  const location = profile?.location || 'Pakistan';
  const year = new Date().getFullYear();

  const columns: { title: string; items: FooterLink[] }[] = [
    {
      title: 'Pages',
      items: [
        { label: 'Home', to: 'top' },
        { label: 'Services', to: 'services' },
        { label: 'Projects', to: 'projects' },
        { label: 'Stack', to: 'stack' },
        { label: 'Experience', to: 'experience' },
        { label: 'Contact', to: 'contact' },
      ],
    },
    {
      title: 'Services',
      items: [
        { label: 'SaaS MVPs', to: 'services' },
        { label: 'Web Apps', to: 'services' },
        { label: 'Websites', to: 'services' },
        { label: 'Web Portals', to: 'services' },
        { label: 'AI Features', to: 'services' },
      ],
    },
    {
      title: 'More',
      items: [
        { label: 'How I Work', to: 'services' },
        { label: 'Hire on Fiverr', href: FIVERR_URL },
        ...(profile?.cv_url ? [{ label: 'Résumé', href: profile.cv_url }] : []),
        { label: 'Ask My Bot', onClick: () => window.dispatchEvent(new Event('open-chatbot')) },
      ],
    },
    {
      title: 'Recent work',
      items: projects.slice(0, 5).map((p) => (p.live_url ? { label: p.title, href: p.live_url } : { label: p.title, to: 'projects' })),
    },
    {
      title: 'Connect',
      items: [
        ...(profile?.linkedin_url ? [{ label: 'LinkedIn', href: profile.linkedin_url, icon: <Linkedin size={15} /> }] : []),
        ...(profile?.github_url ? [{ label: 'GitHub', href: profile.github_url, icon: <Github size={15} /> }] : []),
        { label: 'Email', href: `mailto:${email}`, icon: <Mail size={15} /> },
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-white text-ink-900 border-t border-neutral-200">
      {/* soft concentric rings in the background */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 w-[70rem] h-[70rem] opacity-60"
        style={{
          background:
            'repeating-radial-gradient(circle at center, rgba(20,184,166,0.05) 0 1px, transparent 1px 38px), radial-gradient(circle at center, rgba(20,184,166,0.06), transparent 60%)',
          maskImage: 'radial-gradient(circle at center, #000 0%, transparent 65%)',
          WebkitMaskImage: 'radial-gradient(circle at center, #000 0%, transparent 65%)',
        }}
      />

      <div className="relative max-w-container mx-auto px-5 sm:px-6 lg:px-8 pt-12 pb-10 sm:pt-14 sm:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_2fr] gap-10 lg:gap-14">
          {/* Left: brand + headline + CTAs */}
          <div>
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-xl bg-ink-900 text-white flex items-center justify-center font-display font-bold text-sm relative">
                {getInitials(name)}
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-primary-400" />
              </span>
              <div>
                <p className="font-display font-semibold text-lg leading-tight">{name}</p>
                <p className="text-xs text-neutral-500 mt-0.5">React · SaaS · AI</p>
              </div>
            </div>

            <h2 className="mt-5 font-display font-bold tracking-tight text-[2.3rem] sm:text-5xl leading-[1.05]">
              Got an idea?
              <br />
              Let&apos;s ship it.
            </h2>

            <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-neutral-600">
              Full-stack web developer based in {location}. Available for freelance projects, SaaS MVPs and remote roles.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm tracking-wider uppercase shadow-[0_10px_25px_-8px_rgba(13,148,136,0.7)] transition-colors"
              >
                Email me
              </a>
              {profile?.cv_url ? (
                <a
                  href={profile.cv_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-ink-900 text-ink-900 hover:bg-ink-900 hover:text-white font-semibold text-sm tracking-wider uppercase transition-colors"
                >
                  Résumé
                </a>
              ) : (
                <a
                  href={FIVERR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-ink-900 text-ink-900 hover:bg-ink-900 hover:text-white font-semibold text-sm tracking-wider uppercase transition-colors"
                >
                  Fiverr
                </a>
              )}
            </div>
          </div>

          {/* Right: link columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-8">
            {columns.map((col) =>
              col.items.length === 0 ? null : (
                <div
                  key={col.title}
                  // On phones, Recent work gets the full width at the end so long project names fit.
                  className={`min-w-0 ${col.title === 'Recent work' ? 'col-span-2 order-last sm:col-span-1 sm:order-none' : ''}`}
                >
                  <h4 className="text-sm text-neutral-500 mb-3.5">{col.title}</h4>
                  <ul className="space-y-2.5">
                    {col.items.map((item) => (
                      <li key={item.label}>
                        <FooterItem item={item} />
                      </li>
                    ))}
                  </ul>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-neutral-200">
        <div className="max-w-container mx-auto px-5 sm:px-6 lg:px-8 pt-5 pb-24 sm:py-5 sm:pr-24 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] sm:text-sm text-neutral-500">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-md bg-ink-900 text-white flex items-center justify-center font-display font-bold text-[0.6rem]">
              {getInitials(name)}
            </span>
            <span>
              &copy; {year} {name}.<span className="hidden sm:inline"> Built with React, Supabase and plenty of coffee.</span>
            </span>
          </div>
          <div className="flex items-center gap-5">
            <button type="button" onClick={() => scrollToId('top')} className="inline-flex items-center gap-1.5 hover:text-ink-900 transition-colors">
              Back to top <ArrowUp size={14} />
            </button>
            <span className="inline-flex items-center gap-2">
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-70 animate-ping" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
              </span>
              Open for new projects
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
