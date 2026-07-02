import { motion } from 'framer-motion';
import { useSkills } from '../../hooks/usePortfolioData';

const categoryLabels = {
  web_tech: 'Web Technologies',
  it_support: 'IT Support',
  soft_skills: 'Soft Skills',
};

const categoryColors = {
  web_tech: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  it_support: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  soft_skills: { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
};

function Skills() {
  const { skills, loading } = useSkills();

  const groupedSkills = skills.reduce(
    (acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    },
    {} as Record<string, typeof skills>
  );

  if (loading) {
    return (
      <section id="skills" className="py-20 bg-white">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">Loading skills...</div>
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
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Skills & Expertise</h2>
          <p className="section-subtitle mx-auto">
            A comprehensive toolkit developed through education, hands-on experience, and continuous learning.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(groupedSkills).map(
            ([category, categorySkills], categoryIndex) => {
              const colors =
                categoryColors[category as keyof typeof categoryColors] ||
                categoryColors.web_tech;
              const label =
                categoryLabels[category as keyof typeof categoryLabels] ||
                category;

              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                  className="card p-6"
                >
                  <h3 className="text-lg font-semibold text-neutral-900 mb-4 pb-3 border-b border-neutral-100">
                    {label}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {categorySkills.map((skill) => (
                      <span
                        key={skill.id}
                        className={`px-3 py-1.5 text-sm font-medium rounded-lg border ${colors.bg} ${colors.text} ${colors.border}`}
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}

export default Skills;
