import { useState } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useCertifications } from '../../hooks/usePortfolioData';
import type { Certification } from '../../lib/supabase';

function AdminCertifications() {
  const { certifications, loading } = useCertifications();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Certification | null>(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    provider: '',
    start_date: '',
    end_date: '',
    order: 0,
  });

  const resetForm = () => {
    setFormData({ title: '', provider: '', start_date: '', end_date: '', order: 0 });
    setEditing(null);
  };

  const handleEdit = (cert: Certification) => {
    setEditing(cert);
    setFormData({
      title: cert.title,
      provider: cert.provider,
      start_date: cert.start_date || '',
      end_date: cert.end_date || '',
      order: cert.order,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const data = {
      title: formData.title,
      provider: formData.provider,
      start_date: formData.start_date || null,
      end_date: formData.end_date || null,
      order: formData.order,
    };

    try {
      if (editing) {
        const { error } = await supabase.from('certifications').update(data).eq('id', editing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('certifications').insert(data);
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
    if (!confirm('Delete this certification?')) return;

    try {
      const { error } = await supabase.from('certifications').delete().eq('id', id);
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
        <h1 className="text-2xl font-bold text-neutral-900">Certifications</h1>
        <button onClick={() => { resetForm(); setIsModalOpen(true); }} className="btn-primary">
          <Plus size={18} className="mr-2" />
          Add Certification
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certifications.map((cert) => (
          <div key={cert.id} className="card p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold text-neutral-900">{cert.title}</h3>
                <p className="text-neutral-600">{cert.provider}</p>
                <p className="text-sm text-primary-600 mt-1">
                  {cert.start_date}{cert.end_date && ` - ${cert.end_date}`}
                </p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(cert)} className="btn-outline text-sm">
                  <Edit size={14} className="mr-1" />
                  Edit
                </button>
                <button onClick={() => handleDelete(cert.id)} className="btn-outline text-sm text-red-600 hover:bg-red-50">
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
                  {editing ? 'Edit Certification' : 'Add Certification'}
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 text-neutral-400">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="label">Title *</label>
                  <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required className="input-field" />
                </div>
                <div>
                  <label className="label">Provider *</label>
                  <input type="text" value={formData.provider} onChange={(e) => setFormData({ ...formData, provider: e.target.value })} required className="input-field" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Start Date</label>
                    <input type="text" value={formData.start_date} onChange={(e) => setFormData({ ...formData, start_date: e.target.value })} className="input-field" />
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

export default AdminCertifications;
