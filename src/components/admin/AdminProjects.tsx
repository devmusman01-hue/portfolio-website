import { useState, useEffect, useRef } from 'react';
import { Plus, Edit, Trash2, X, Upload, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useProjects } from '../../hooks/usePortfolioData';
import type { Project } from '../../lib/supabase';

function AdminProjects() {
  const { projects, loading, error } = useProjects();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'landing_page' as 'landing_page' | 'portal',
    thumbnail_url: '',
    live_url: '',
    github_url: '',
    tech_stack: '',
    order: 0,
  });

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: 'landing_page',
      thumbnail_url: '',
      live_url: '',
      github_url: '',
      tech_stack: '',
      order: 0,
    });
    setEditingProject(null);
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description || '',
      category: project.category,
      thumbnail_url: project.thumbnail_url || '',
      live_url: project.live_url || '',
      github_url: project.github_url || '',
      tech_stack: project.tech_stack.join(', '),
      order: project.order,
    });
    setIsModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;
      const filePath = fileName;

      const { error: uploadError } = await supabase.storage
        .from('project-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('project-images').getPublicUrl(filePath);
      setFormData({ ...formData, thumbnail_url: data.publicUrl });
    } catch (err) {
      console.error('Upload error:', err);
      alert('Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const techStackArray = formData.tech_stack
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t);

    const projectData = {
      title: formData.title,
      description: formData.description || null,
      category: formData.category,
      thumbnail_url: formData.thumbnail_url || null,
      live_url: formData.live_url || null,
      github_url: formData.github_url || null,
      tech_stack: techStackArray,
      order: formData.order,
    };

    try {
      if (editingProject) {
        const { error } = await supabase
          .from('projects')
          .update(projectData)
          .eq('id', editingProject.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('projects').insert(projectData);
        if (error) throw error;
      }

      setIsModalOpen(false);
      resetForm();
      window.location.reload();
    } catch (err) {
      console.error('Save error:', err);
      alert('Failed to save project');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;

    try {
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) throw error;
      window.location.reload();
    } catch (err) {
      console.error('Delete error:', err);
      alert('Failed to delete project');
    }
  };

  if (loading) {
    return <div className="text-neutral-600">Loading...</div>;
  }

  if (error) {
    return <div className="text-red-600">Error loading projects</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-neutral-900">Projects</h1>
        <button
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
          className="btn-primary"
        >
          <Plus size={18} className="mr-2" />
          Add Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => (
          <div key={project.id} className="card p-4">
            <div className="aspect-video bg-neutral-100 rounded-lg mb-3 overflow-hidden">
              {project.thumbnail_url ? (
                <img
                  src={project.thumbnail_url}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-neutral-400">
                  No image
                </div>
              )}
            </div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-neutral-900">{project.title}</h3>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  project.category === 'landing_page'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-green-100 text-green-700'
                }`}
              >
                {project.category === 'landing_page' ? 'Landing' : 'Portal'}
              </span>
            </div>
            <p className="text-sm text-neutral-600 line-clamp-2 mb-3">
              {project.description}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(project)}
                className="flex-1 btn-outline text-sm !py-2"
              >
                <Edit size={14} className="mr-1" />
                Edit
              </button>
              <button
                onClick={() => handleDelete(project.id)}
                className="btn-outline text-sm !py-2 !px-3 text-red-600 hover:bg-red-50"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-neutral-900">
                  {editingProject ? 'Edit Project' : 'Add Project'}
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 text-neutral-400 hover:text-neutral-600"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="label">Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    required
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="label">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    rows={3}
                    className="input-field resize-none"
                  />
                </div>

                <div>
                  <label className="label">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        category: e.target.value as typeof formData.category,
                      })
                    }
                    className="input-field"
                  >
                    <option value="landing_page">Landing Page</option>
                    <option value="portal">Portal/Web App</option>
                  </select>
                </div>

                <div>
                  <label className="label">Thumbnail Image</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={formData.thumbnail_url}
                      onChange={(e) =>
                        setFormData({ ...formData, thumbnail_url: e.target.value })
                      }
                      placeholder="Image URL or upload"
                      className="input-field flex-1"
                    />
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploading}
                      className="btn-outline"
                    >
                      {uploading ? (
                        <Loader2 size={18} className="animate-spin" />
                      ) : (
                        <Upload size={18} />
                      )}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Live URL</label>
                    <input
                      type="url"
                      value={formData.live_url}
                      onChange={(e) =>
                        setFormData({ ...formData, live_url: e.target.value })
                      }
                      className="input-field"
                      placeholder="https://..."
                    />
                  </div>
                  <div>
                    <label className="label">GitHub URL</label>
                    <input
                      type="url"
                      value={formData.github_url}
                      onChange={(e) =>
                        setFormData({ ...formData, github_url: e.target.value })
                      }
                      className="input-field"
                      placeholder="https://github.com/..."
                    />
                  </div>
                </div>

                <div>
                  <label className="label">Tech Stack</label>
                  <input
                    type="text"
                    value={formData.tech_stack}
                    onChange={(e) =>
                      setFormData({ ...formData, tech_stack: e.target.value })
                    }
                    placeholder="React, TypeScript, Tailwind (comma separated)"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="label">Order</label>
                  <input
                    type="number"
                    value={formData.order}
                    onChange={(e) =>
                      setFormData({ ...formData, order: parseInt(e.target.value) || 0 })
                    }
                    className="input-field"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="btn-outline"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="btn-primary disabled:opacity-50"
                  >
                    {saving ? 'Saving...' : 'Save Project'}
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

export default AdminProjects;
