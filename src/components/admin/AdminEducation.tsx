import { useState } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useEducation } from '../../hooks/usePortfolioData';
import type { Education } from '../../lib/supabase';

function AdminEducation() {
  const { education, loading } = useEducation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Education | null>(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    degree: '',
    institution: '',
    start_date: '',
    end_date: '',
    order: 0,
  });

  const resetForm = () => {
    setFormData({ degree: '', institution: '', start_date: '', end_date: '', order: 0 });
    setEditing(null);
  };

  const handleEdit = (edu: Education) => {
    setEditing(edu);
    setFormData({
      degree: edu.degree,
      institution: edu.institution,
      start_date: edu.start_date,
      end_date: edu.end_date || '',
      order: edu.order,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const data = {
      degree: formData.degree,
      institution: formData.institution,
      start_date: formData.start_date,
      end_date: formData.end_date || null,
      order: formData.order,
    };

    try {
      if (editing) {
        const { error } = await supabase.from('education').update(data).eq('id', editing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('education').insert(data);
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
    if (!confirm('Delete this education entry?')) return;

    try {
      const { error } = await supabase.from('education').delete().eq('id', id);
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
        <h1 className="text-2xl font-bold text-neutral-900">Education</h1>
        <button onClick={() => { resetForm(); setIsModalOpen(true); }} className="btn-primary">
          <Plus size={18} className="mr-2" />
          Add Education
        </button>
      </div>

      <div className="space-y-4">
        {education.map((edu) => (
          <div key={edu.id} className="card p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold text-neutral-900">{edu.degree}</h3>
                <p className="text-neutral-600">{edu.institution}</p>
                <p className="text-sm text-primary-600 mt-1">
                  {edu.start_date} - {edu.end_date || 'Present'}
                </p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(edu)} className="btn-outline text-sm">
                  <Edit size={14} className="mr-1" />
                  Edit
                </button>
                <button onClick={() => handleDelete(edu.id)} className="btn-outline text-sm text-red-600 hover:bg-red-50">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-neutral-900">
                  {editing ? 'Edit Education' : 'Add Education'}
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 text-neutral-400">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="label">Degree *</label>
                  <input type="text" value={formData.degree} onChange={(e) => setFormData({ ...formData, degree: e.target.value })} required className="input-field" />
                </div>
                <div>
                  <label className="label">Institution *</label>
                  <input type="text" value={formData.institution} onChange={(e) => setFormData({ ...formData, institution: e.target.value })} required className="input-field" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Start Date *</label>
                    <input type="text" value={formData.start_date} onChange={(e) => setFormData({ ...formData, start_date: e.target.value })} required className="input-field" />
                  </div>
                  <div>
                    <label className="label">End Date</label>
                    <input type="text" value={formData.end_date} onChange={(e) => setFormData({ ...formData, end_date: e.target.value })} className="input-field" />
                  </div>
                </div>
                <div>
                  <label className="label">Order</label>
                  <input type="number" value={formData.order} onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })} className="input-field" />
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="btn-outline">Cancel</button>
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

export default AdminEducation;
