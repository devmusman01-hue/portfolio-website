import { useState } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useExperience } from '../../hooks/usePortfolioData';
import type { Experience } from '../../lib/supabase';

function AdminExperience() {
  const { experience, loading } = useExperience();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Experience | null>(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    role: '',
    company: '',
    location: '',
    start_date: '',
    end_date: '',
    bullet_points: '',
    order: 0,
  });

  const resetForm = () => {
    setFormData({
      role: '',
      company: '',
      location: '',
      start_date: '',
      end_date: '',
      bullet_points: '',
      order: 0,
    });
    setEditing(null);
  };

  const handleEdit = (exp: Experience) => {
    setEditing(exp);
    setFormData({
      role: exp.role,
      company: exp.company,
      location: exp.location || '',
      start_date: exp.start_date,
      end_date: exp.end_date || '',
      bullet_points: exp.bullet_points.join('\n'),
      order: exp.order,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const bulletPoints = formData.bullet_points
      .split('\n')
      .map((b) => b.trim())
      .filter((b) => b);

    const data = {
      role: formData.role,
      company: formData.company,
      location: formData.location || null,
      start_date: formData.start_date,
      end_date: formData.end_date || null,
      bullet_points: bulletPoints,
      order: formData.order,
    };

    try {
      if (editing) {
        const { error } = await supabase
          .from('experience')
          .update(data)
          .eq('id', editing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('experience').insert(data);
        if (error) throw error;
      }

      setIsModalOpen(false);
      resetForm();
      window.location.reload();
    } catch (err) {
      console.error('Save error:', err);
      alert('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this experience entry?')) return;

    try {
      const { error } = await supabase.from('experience').delete().eq('id', id);
      if (error) throw error;
      window.location.reload();
    } catch (err) {
      console.error('Delete error:', err);
      alert('Failed to delete');
    }
  };

  if (loading) {
    return <div className="text-neutral-600">Loading...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-neutral-900">Experience</h1>
        <button
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
          className="btn-primary"
        >
          <Plus size={18} className="mr-2" />
          Add Experience
        </button>
      </div>

      <div className="space-y-4">
        {experience.map((exp) => (
          <div key={exp.id} className="card p-6">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-lg font-semibold text-neutral-900">{exp.role}</h3>
                <p className="text-neutral-600">
                  {exp.company}
                  {exp.location && ` • ${exp.location}`}
                </p>
                <p className="text-sm text-primary-600 mt-1">
                  {exp.start_date} - {exp.end_date || 'Present'}
                </p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(exp)} className="btn-outline text-sm">
                  <Edit size={14} className="mr-1" />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(exp.id)}
                  className="btn-outline text-sm text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            <ul className="mt-3 space-y-1">
              {exp.bullet_points.map((point, i) => (
                <li key={i} className="text-sm text-neutral-600 flex items-start gap-2">
                  <span className="text-primary-500 mt-0.5">•</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-neutral-900">
                  {editing ? 'Edit Experience' : 'Add Experience'}
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 text-neutral-400">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="label">Role *</label>
                  <input
                    type="text"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    required
                    className="input-field"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Company *</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      required
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="label">Location</label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="input-field"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Start Date *</label>
                    <input
                      type="text"
                      value={formData.start_date}
                      onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                      placeholder="e.g., Feb 2025"
                      required
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="label">End Date</label>
                    <input
                      type="text"
                      value={formData.end_date}
                      onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                      placeholder="Leave empty for Present"
                      className="input-field"
                    />
                  </div>
                </div>
                <div>
                  <label className="label">Bullet Points (one per line)</label>
                  <textarea
                    value={formData.bullet_points}
                    onChange={(e) => setFormData({ ...formData, bullet_points: e.target.value })}
                    rows={5}
                    className="input-field resize-none"
                    placeholder="Enter each point on a new line"
                  />
                </div>
                <div>
                  <label className="label">Order</label>
                  <input
                    type="number"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                    className="input-field"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="btn-outline">
                    Cancel
                  </button>
                  <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
                    {saving ? 'Saving...' : 'Save'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminExperience;
