import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useSkills } from '../../hooks/usePortfolioData';
import type { Skill } from '../../lib/supabase';

const categoryLabels = {
  web_tech: 'Web Technologies',
  it_support: 'IT Support',
  soft_skills: 'Soft Skills',
};

function AdminSkills() {
  const { skills, loading } = useSkills();
  const [saving, setSaving] = useState(false);
  const [newSkill, setNewSkill] = useState({ name: '', category: 'web_tech' as Skill['category'] });

  const groupedSkills = skills.reduce(
    (acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    },
    {} as Record<string, Skill[]>
  );

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.name.trim()) return;

    setSaving(true);
    try {
      const { error } = await supabase.from('skills').insert({
        name: newSkill.name.trim(),
        category: newSkill.category,
        order: (groupedSkills[newSkill.category]?.length || 0) + 1,
      });

      if (error) throw error;

      setNewSkill({ name: '', category: 'web_tech' });
      window.location.reload();
    } catch (err) {
      console.error('Add error:', err);
      alert('Failed to add skill');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this skill?')) return;

    try {
      const { error } = await supabase.from('skills').delete().eq('id', id);
      if (error) throw error;
      window.location.reload();
    } catch (err) {
      console.error('Delete error:', err);
      alert('Failed to delete skill');
    }
  };

  if (loading) {
    return <div className="text-neutral-600">Loading...</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900 mb-6">Skills</h1>

      <div className="card p-6 mb-6">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Add New Skill</h2>
        <form onSubmit={handleAdd} className="flex gap-3">
          <input
            type="text"
            value={newSkill.name}
            onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
            placeholder="Skill name"
            className="input-field flex-1"
            required
          />
          <select
            value={newSkill.category}
            onChange={(e) =>
              setNewSkill({
                ...newSkill,
                category: e.target.value as Skill['category'],
              })
            }
            className="input-field"
          >
            <option value="web_tech">Web Technologies</option>
            <option value="it_support">IT Support</option>
            <option value="soft_skills">Soft Skills</option>
          </select>
          <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
            <Plus size={18} className="mr-1" />
            Add
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.entries(groupedSkills).map(([category, categorySkills]) => (
          <div key={category} className="card p-6">
            <h2 className="text-lg font-semibold text-neutral-900 mb-4">
              {categoryLabels[category as keyof typeof categoryLabels] || category}
            </h2>
            <div className="space-y-2">
              {categorySkills.map((skill) => (
                <div
                  key={skill.id}
                  className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg"
                >
                  <span className="text-neutral-700">{skill.name}</span>
                  <button
                    onClick={() => handleDelete(skill.id)}
                    className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminSkills;
