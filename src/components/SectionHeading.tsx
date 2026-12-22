import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  light?: boolean;
}

function SectionHeading({ eyebrow, title, subtitle, align = 'center', light = false }: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-10 sm:mb-14 ${isCenter ? 'text-left sm:text-center sm:mx-auto max-w-2xl' : 'text-left max-w-2xl'}`}
    >
      <div className={`flex items-center gap-3 mb-3 sm:mb-4 ${isCenter ? 'justify-start sm:justify-center' : 'justify-start'}`}>
        <span className={`h-px w-8 ${light ? 'bg-primary-400' : 'bg-primary-500'}`} />
        <span className={light ? 'eyebrow-dark' : 'eyebrow'}>{eyebrow}</span>
      </div>
      <h2 className={`text-[1.75rem] leading-tight sm:text-4xl font-bold mb-3 sm:mb-4 ${light ? 'text-white' : 'text-neutral-900'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-[15px] sm:text-lg leading-relaxed ${light ? 'text-neutral-300' : 'text-neutral-600'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export default SectionHeading;
