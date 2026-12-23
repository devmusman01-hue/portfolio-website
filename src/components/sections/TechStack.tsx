import { motion } from 'framer-motion';
import { Layout, Database, Brain, Wrench, type LucideIcon } from 'lucide-react';
import TechGlobe from '../TechGlobe';

type Group = { title: string; icon: LucideIcon; use: string; items: string };

const groups: Group[] = [
  { title: 'Front end', icon: Layout, use: 'Fast, good-looking screens', items: 'React, Next.js, TypeScript, Tailwind CSS, Framer Motion' },
  { title: 'Back end & data', icon: Database, use: 'Logins, data and payments', items: 'Supabase, PostgreSQL, Node.js, Express, MongoDB, Firebase' },
  { title: 'AI & media', icon: Brain, use: 'Smart features and uploads', items: 'Groq AI, LLM APIs, AI chat assistants, Cloudinary' },
  { title: 'Shipping', icon: Wrench, use: 'Launch and keep it running', items: 'Git, GitHub, Netlify, Vercel, React Native (Expo)' },
];

function TechStack() {
  return (
    <section id="stack" className="relative py-16 sm:py-24 bg-ink-950 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern bg-grid bg-grid-fade opacity-30" />

      <div className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-y-2 lg:gap-y-0 lg:gap-x-16 items-center">
          {/* On phones the globe sits right under the intro, like the desktop's side-by-side view */}
          <motion.div
            className="lg:col-start-1 lg:row-start-1 lg:self-end"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-10 bg-primary-400" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-primary-300">Tech Stack</span>
            </div>
            <h2 className="text-[1.75rem] leading-tight sm:text-5xl font-bold text-white mb-4">
              The tools behind every build
            </h2>
            <p className="text-[15px] sm:text-lg text-neutral-400 leading-relaxed mb-2 lg:mb-8 max-w-xl">
              Everything I build with, all in one place. Drag the globe to spin it, hover a logo to see its name and tap one to flip it.
            </p>
          </motion.div>

          <motion.div
            className="order-3 lg:order-none lg:col-start-1 lg:row-start-2 lg:self-start mt-4 lg:mt-0"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="divide-y divide-white/10 border-y border-white/10">
              {groups.map((group) => {
                const Icon = group.icon;
                return (
                  <div key={group.title} className="flex items-start gap-4 py-4">
                    <span className="w-10 h-10 rounded-xl bg-primary-500/15 flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-primary-300" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-white font-semibold">
                        {group.title}
                        <span className="text-neutral-500 font-normal"> · {group.use}</span>
                      </p>
                      <p className="text-sm text-neutral-400 mt-0.5">{group.items}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            className="order-2 lg:order-none lg:col-start-2 lg:row-start-1 lg:row-span-2"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8 }}
          >
            <TechGlobe />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default TechStack;
