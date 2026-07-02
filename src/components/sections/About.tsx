import { motion } from 'framer-motion';
import { Code, Monitor, Server } from 'lucide-react';
import { useExpertiseCards } from '../../hooks/usePortfolioData';

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  code: Code,
  monitor: Monitor,
  server: Server,
};

const categoryInfo = [
  {
    title: 'Web Development',
    description: 'Building responsive, modern web applications using React, TypeScript, and the MERN stack.',
    icon: 'code',
  },
  {
    title: 'IT Support',
    description: 'Providing comprehensive hardware and software troubleshooting, user onboarding, and technical assistance.',
    icon: 'monitor',
  },
  {
    title: 'Systems & Network Administration',
    description: 'Managing computer systems, network infrastructure, and CCTV surveillance systems.',
    icon: 'server',
  },
];

function About() {
  const { cards, loading } = useExpertiseCards();

  const expertiseCards = cards.length > 0 ? cards : categoryInfo.map((info, i) => ({
    id: `default-${i}`,
    title: info.title,
    description: info.description,
    icon: info.icon,
    order: i + 1,
    updated_at: new Date().toISOString(),
  }));

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">What I Do</h2>
          <p className="section-subtitle mx-auto">
            Combining technical expertise with a passion for problem-solving to deliver comprehensive IT solutions.
          </p>
        </motion.div>

        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {expertiseCards.map((card, index) => {
              const Icon = iconMap[card.icon] || Code;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card p-8 text-center group hover:border-primary-200"
                >
                  <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-primary-50 flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                    <Icon size={28} className="text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                    {card.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default About;
