import { motion } from 'framer-motion';
import { Code2, Headphones, Users } from 'lucide-react';
import { useSkills } from '../../hooks/usePortfolioData';
import SectionHeading from '../SectionHeading';

const categoryConfig = {
  web_tech: {
    label: 'Web Technologies',
    icon: Code2,
    gradient: 'from-primary-500 to-primary-700',
    bar: 'bg-primary-500',
    badge: 'bg-primary-50 text-primary-700 border-primary-200 hover:bg-primary-100',
  },
  it_support: {
    label: 'IT Support',
    icon: Headphones,
    gradient: 'from-amber-400 to-amber-600',
    bar: 'bg-amber-500',
    badge: 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100',
  },
  soft_skills: {
    label: 'Soft Skills',
    icon: Users,
    gradient: 'from-emerald-400 to-emerald-600',
    bar: 'bg-emerald-500',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100',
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
      <section id="skills" className="py-24 bg-white">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          Loading skills...
        </div>
      </section>
    );
  }

  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills & Expertise"
          subtitle="A comprehensive toolkit developed through education, hands-on experience, and continuous learning."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.entries(groupedSkills).map(([category, categorySkills], categoryIndex) => {
            const config =
              categoryConfig[category as keyof typeof categoryConfig] || categoryConfig.web_tech;
            const Icon = config.icon;

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                className="relative card overflow-hidden hover:-translate-y-1.5"
              >
                <div className={`h-1.5 bg-gradient-to-r ${config.gradient}`} />
                <div className="p-7">
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${config.gradient} flex items-center justify-center shadow-sm`}>
                      <Icon size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-neutral-900">{config.label}</h3>
                      <p className="text-xs text-neutral-400">{categorySkills.length} skills</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {categorySkills.map((skill) => (
                      <span
                        key={skill.id}
                        className={`px-3 py-1.5 text-sm font-medium rounded-full border transition-colors ${config.badge}`}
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
