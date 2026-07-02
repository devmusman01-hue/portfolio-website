import { motion } from 'framer-motion';
import { Code2, Headphones, Users } from 'lucide-react';
import { useSkills } from '../../hooks/usePortfolioData';

const categoryConfig = {
  web_tech: {
    label: 'Web Technologies',
    icon: Code2,
    accent: 'bg-primary-600',
    badge: 'bg-primary-50 text-primary-700 border-primary-200',
  },
  it_support: {
    label: 'IT Support',
    icon: Headphones,
    accent: 'bg-amber-500',
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  soft_skills: {
    label: 'Soft Skills',
    icon: Users,
    accent: 'bg-emerald-500',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
};

function Skills() {
  const { skills, loading } = useSkills();

  const groupedSkills = skills.reduce(
    (acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = [];
      acc[skill.category].push(skill);
      return acc;
    },
    {} as Record<string, typeof skills>
  );

  if (loading) {
    return (
      <section id="skills" className="py-20 bg-white">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          Loading skills...
        </div>
      </section>
    );
  }

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Skills & Expertise</h2>
          <p className="section-subtitle mx-auto">
            A comprehensive toolkit developed through education, hands-on experience, and continuous learning.
          </p>
        </motion.div>

        <div className="space-y-6">
          {Object.entries(groupedSkills).map(([category, categorySkills], categoryIndex) => {
            const config =
              categoryConfig[category as keyof typeof categoryConfig] || categoryConfig.web_tech;
            const Icon = config.icon;

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                className="relative bg-white rounded-xl border border-neutral-100 shadow-sm overflow-hidden"
              >
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${config.accent}`} />
                <div className="p-6 pl-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-lg ${config.accent} bg-opacity-10`}>
                      <Icon size={20} className="text-neutral-700" />
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900">{config.label}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {categorySkills.map((skill) => (
                      <span
                        key={skill.id}
                        className={`px-3 py-1.5 text-sm font-medium rounded-full border ${config.badge}`}
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;