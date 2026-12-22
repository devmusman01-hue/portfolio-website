import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Rocket,
  AppWindow,
  Globe,
  LayoutDashboard,
  Sparkles,
  Check,
  MessageSquare,
  PenTool,
  Code2,
  PartyPopper,
  type LucideIcon,
} from 'lucide-react';
import SectionHeading from '../SectionHeading';

type Service = {
  tag: string;
  short: string;
  title: string;
  description: string;
  points: string[];
  icon: LucideIcon;
  accent: string; // gradient for the visual panel
  chips: string[];
};

// Written for non-technical clients: what they get, not how it's built.
const services: Service[] = [
  {
    tag: 'Most requested',
    short: 'Startup MVPs',
    title: 'Turn your idea into a real online product',
    description:
      'Have an idea for an app or online service? I build the first working version you can show to customers and investors, so you can start getting users and feedback quickly.',
    points: [
      'Ready to launch in weeks, not months',
      'Customers sign up and pick a plan',
      'One dashboard to manage everything',
      'Built to grow as your customers grow',
    ],
    icon: Rocket,
    accent: 'from-primary-500 via-teal-500 to-emerald-500',
    chips: ['Sign up', 'Plans & payments', 'Admin dashboard'],
  },
  {
    tag: 'For businesses',
    short: 'Business Web Apps',
    title: 'Custom web apps for your business',
    description:
      'If your team still runs things on spreadsheets, WhatsApp and paper, I can turn that work into a simple online tool everyone can use from any device.',
    points: [
      'Bookings, orders, inventory or records',
      'Works on phone, tablet and computer',
      'Your data stays organised in one place',
      'Easy for your team to learn',
    ],
    icon: AppWindow,
    accent: 'from-sky-500 via-blue-500 to-indigo-500',
    chips: ['Bookings', 'Reports', 'Team access'],
  },
  {
    tag: 'Get found online',
    short: 'Websites',
    title: 'Websites that bring you customers',
    description:
      'A fast, modern website that explains what you do, builds trust and turns visitors into calls, messages and sales.',
    points: [
      'Looks great on every screen',
      'Fast loading and Google-friendly',
      'Contact forms and WhatsApp buttons',
      'Easy for you to update later',
    ],
    icon: Globe,
    accent: 'from-amber-400 via-orange-500 to-rose-500',
    chips: ['Fast', 'Mobile-friendly', 'Google-ready'],
  },
  {
    tag: 'Manage everything',
    short: 'Portals & Dashboards',
    title: 'Portals for your customers, staff or students',
    description:
      'A private area where each person logs in and sees only what they should: customers track orders, staff manage tasks, students take tests.',
    points: [
      'Separate logins for each type of user',
      'Admins control who can see what',
      'Upload, search and manage your content',
      'Clear charts and reports',
    ],
    icon: LayoutDashboard,
    accent: 'from-violet-500 via-purple-500 to-fuchsia-500',
    chips: ['Logins', 'Roles', 'Reports'],
  },
  {
    tag: 'Work smarter',
    short: 'AI Features',
    title: 'Add AI to save time and wow your users',
    description:
      'Add smart features to your product, like a chat assistant that answers customer questions 24/7, or tools that write and improve content in seconds.',
    points: [
      'AI chat assistant that knows your business',
      'Automatic writing and rewriting',
      'Answers in English or Urdu',
      'Less repetitive work for your team',
    ],
    icon: Sparkles,
    accent: 'from-pink-500 via-rose-500 to-primary-500',
    chips: ['AI assistant', '24/7 answers', 'Auto-writing'],
  },
];

const steps = [
  { icon: MessageSquare, title: 'Tell me your idea', text: 'A quick chat about what you need and who it is for.' },
  { icon: PenTool, title: 'I plan and design it', text: 'You see how it will look before anything is built.' },
  { icon: Code2, title: 'I build it', text: 'Regular updates, so you always know where things are.' },
  { icon: PartyPopper, title: 'Launch and support', text: 'We go live together, and I stay around to help.' },
];

function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="relative bg-white overflow-hidden">
      <div className="hidden md:block absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-primary-100/50 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24">
        <SectionHeading
          eyebrow="What I Build"
          title="Whatever you need online, I can build it"
          subtitle="Tell me what you want to achieve. I'll handle the technical side and keep you in the loop in plain language."
        />

        {/* Expanding panels: hover or tap a panel to open it */}
        <div className="flex flex-col lg:flex-row gap-3 lg:h-[520px]">
          {services.map((service, i) => (
            <ServicePanel
              key={service.title}
              service={service}
              index={i}
              isActive={i === active}
              onActivate={() => setActive(i)}
            />
          ))}
        </div>
      </div>

      {/* How we work together */}
      <div className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pb-24">
        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-left sm:text-center text-xl sm:text-3xl font-bold text-neutral-900 mb-8 sm:mb-12"
        >
          How we&apos;ll work together
        </motion.h3>
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          <motion.div
            className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-primary-200 via-primary-500 to-primary-200 origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          />
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.2 }}
                className="relative flex sm:block items-start gap-4 text-left sm:text-center"
              >
                <div className="relative z-10 flex-shrink-0 sm:mx-auto sm:mb-5 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-white border border-primary-200 shadow-soft flex items-center justify-center">
                  <Icon size={22} className="text-primary-600" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary-600 text-white text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-semibold text-neutral-900 mb-1 sm:mb-1.5">{step.title}</h4>
                  <p className="text-sm text-neutral-600 sm:max-w-[16rem] sm:mx-auto">{step.text}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ServicePanel({
  service,
  index,
  isActive,
  onActivate,
}: {
  service: Service;
  index: number;
  isActive: boolean;
  onActivate: () => void;
}) {
  const Icon = service.icon;
  return (
    <motion.div
      layout
      onMouseEnter={onActivate}
      onClick={onActivate}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ layout: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.5, delay: index * 0.08 }, y: { duration: 0.5, delay: index * 0.08 } }}
      className={`relative cursor-pointer rounded-[1.75rem] overflow-hidden ${
        isActive ? 'lg:flex-[5] bg-ink-950' : 'lg:flex-[1] bg-ink-900 hover:bg-ink-800'
      }`}
    >
      {/* colour wash */}
      <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} transition-opacity duration-500 ${isActive ? 'opacity-25' : 'opacity-10'}`} />
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />

      {/* Collapsed label (desktop) */}
      {!isActive && (
        <div className="relative hidden lg:flex h-full flex-col items-center justify-between py-7">
          <span className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${service.accent} flex items-center justify-center`}>
            <Icon size={22} className="text-white" />
          </span>
          <span className="[writing-mode:vertical-rl] rotate-180 text-white/90 font-display font-semibold text-lg whitespace-nowrap">
            {service.short}
          </span>
          <span className="text-xs font-bold text-neutral-500">0{index + 1}</span>
        </div>
      )}

      {/* Collapsed row (mobile) */}
      {!isActive && (
        <div className="relative flex lg:hidden items-center gap-4 px-6 py-5 sm:p-5">
          <span className={`w-11 h-11 rounded-xl bg-gradient-to-br ${service.accent} flex items-center justify-center flex-shrink-0`}>
            <Icon size={20} className="text-white" />
          </span>
          <span className="text-white font-semibold">{service.short}</span>
        </div>
      )}

      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="relative h-full grid grid-cols-1 xl:grid-cols-[1.45fr_1fr] gap-8 xl:gap-10 px-7 py-8 sm:p-10 items-center text-white"
        >
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${service.accent} flex items-center justify-center shadow-soft-lg`}>
                <Icon size={22} className="text-white" />
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-primary-200 text-xs font-semibold uppercase tracking-wide">
                {service.tag}
              </span>
            </div>
            <h3 className="text-xl sm:text-3xl font-bold text-white mb-3 sm:mb-4 leading-tight">{service.title}</h3>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-5 sm:mb-6 max-w-xl">{service.description}</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-x-5 gap-y-3 sm:gap-y-3.5 xl:gap-y-2.5">
              {service.points.map((point, i) => (
                <motion.li
                  key={point}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.07 }}
                  className="flex items-center gap-2.5 text-sm sm:text-[15px] leading-snug text-neutral-200"
                >
                  <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Check size={12} className="text-primary-300" />
                  </span>
                  {point}
                </motion.li>
              ))}
            </ul>
          </div>

          <div className={`relative hidden xl:flex h-72 rounded-3xl bg-gradient-to-br ${service.accent} flex-col justify-center gap-2.5 px-6 overflow-hidden`}>
            <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />
            {/* Labels float around the icon in a neat zig-zag: left, icon, right, left. */}
            {[0, -1, 2, 1].map((slot) => {
              if (slot === -1) {
                return (
                  <motion.div
                    key="icon"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative self-center w-20 h-20 rounded-3xl bg-white/95 shadow-soft-lg flex items-center justify-center"
                  >
                    <Icon size={38} className="text-ink-900" />
                  </motion.div>
                );
              }
              const chip = service.chips[slot];
              if (!chip) return null;
              return (
                <motion.span
                  key={chip}
                  className={`relative whitespace-nowrap px-3.5 py-2 rounded-xl bg-white/90 text-ink-900 text-sm font-semibold shadow-soft ${slot === 2 ? 'self-end' : 'self-start'}`}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1, y: [0, slot % 2 ? 5 : -5, 0] }}
                  transition={{ opacity: { delay: 0.35 + slot * 0.1 }, scale: { delay: 0.35 + slot * 0.1 }, y: { duration: 3 + slot, repeat: Infinity, ease: 'easeInOut' } }}
                >
                  {chip}
                </motion.span>
              );
            })}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

export default Services;
