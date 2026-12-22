import { motion } from 'framer-motion';
import { Layout, Database, Brain, Wrench, type LucideIcon } from 'lucide-react';
import SectionHeading from '../SectionHeading';

const marquee = [
  'React', 'Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'PostgreSQL',
  'Node.js', 'Groq AI', 'Cloudinary', 'Framer Motion', 'MongoDB', 'Firebase',
];

type Group = { title: string; icon: LucideIcon; items: string[] };

const groups: Group[] = [
  { title: 'Front End', icon: Layout, items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Framer Motion'] },
  { title: 'Back End & Database', icon: Database, items: ['Supabase', 'PostgreSQL', 'Node.js', 'Express.js', 'MongoDB', 'Firebase'] },
  { title: 'AI & Integrations', icon: Brain, items: ['Groq AI', 'LLM APIs', 'AI chat assistants', 'Cloudinary', 'REST APIs'] },
  { title: 'Workflow', icon: Wrench, items: ['Git & GitHub', 'Netlify', 'React Native (Expo)', 'Responsive design'] },
];

function TechStack() {
  return (
    <section id="stack" className="relative py-16 sm:py-24 bg-ink-950 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern bg-grid bg-grid-fade opacity-30" />
      <div className="hidden md:block absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[120px]" />

      <div className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          light
          eyebrow="Tech Stack"
          title="Tools I build with every day"
          subtitle="A modern, proven stack for shipping fast, secure and scalable web products."
        />
      </div>

      {/* Scrolling tech marquee */}
      <div className="relative mb-10 sm:mb-16 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...marquee, ...marquee].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="mr-3 sm:mr-4 px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base rounded-2xl bg-white/5 border border-white/10 text-neutral-200 font-display font-semibold whitespace-nowrap"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {groups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 sm:p-6 hover:border-primary-400/40 hover:bg-white/[0.07] transition-colors"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-10 h-10 rounded-xl bg-primary-500/15 flex items-center justify-center">
                    <Icon size={19} className="text-primary-300" />
                  </span>
                  <h3 className="text-base font-semibold text-white">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="px-2.5 py-1 text-xs font-medium rounded-lg bg-white/5 text-neutral-300 border border-white/10">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TechStack;
