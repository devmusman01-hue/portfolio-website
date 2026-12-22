import { useState, useRef, useEffect } from 'react';
import { Upload, Loader2, Save } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useProfile, clearProfileCache } from '../../hooks/usePortfolioData';

function AdminProfile() {
  const { profile, loading } = useProfile();
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<'avatar' | 'cv' | null>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const cvInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    full_name: '',
    role_title: '',
    summary: '',
    phone: '',
    email: '',
    location: '',
    cv_url: '',
    avatar_url: '',
    linkedin_url: '',
    github_url: '',
    instagram_url: '',
    facebook_url: '',
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        full_name: profile.full_name,
        role_title: profile.role_title,
        summary: profile.summary || '',
        phone: profile.phone || '',
        email: profile.email || '',
        location: profile.location || '',
        cv_url: profile.cv_url || '',
        avatar_url: profile.avatar_url || '',
        linkedin_url: profile.linkedin_url || '',
        github_url: profile.github_url || '',
        instagram_url: profile.instagram_url || '',
        facebook_url: profile.facebook_url || '',
      });
    }
  }, [profile]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'avatar' | 'cv') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const bucket = type === 'avatar' ? 'profile-images' : 'profile-images';
    setUploading(type);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${type}-${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;

      const { error: uploadError } = await supabase.storage.from(bucket).upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
      setFormData({ ...formData, [`${type}_url`]: data.publicUrl });
    } catch (err) {
      console.error('Upload error:', err);
      alert('Failed to upload file');
    } finally {
      setUploading(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const data = {
      full_name: formData.full_name,
      role_title: formData.role_title,
      summary: formData.summary || null,
      phone: formData.phone || null,
      email: formData.email || null,
      location: formData.location || null,
      cv_url: formData.cv_url || null,
      avatar_url: formData.avatar_url || null,
      linkedin_url: formData.linkedin_url || null,
      github_url: formData.github_url || null,
      instagram_url: formData.instagram_url || null,
      facebook_url: formData.facebook_url || null,
    };

    try {
      if (profile?.id) {
        const { error } = await supabase.from('profile').update(data).eq('id', profile.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('profile').insert(data);
        if (error) throw error;
      }

      clearProfileCache();
      alert('Profile saved successfully!');
    } catch (err) {
      console.error('Save error:', err);
      alert('Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-neutral-600">Loading...</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900 mb-6">Profile & Hero Content</h1>

      <div className="card p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="label">Full Name *</label>
              <input
                type="text"
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                required
                className="input-field"
              />
            </div>
            <div>
              <label className="label">Role Title *</label>
              <input
                type="text"
                value={formData.role_title}
                onChange={(e) => setFormData({ ...formData, role_title: e.target.value })}
                required
                className="input-field"
                placeholder="e.g., Web Developer | IT Support Specialist"
              />
            </div>
          </div>

          <div>
            <label className="label">Professional Summary</label>
            <textarea
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              rows={4}
              className="input-field resize-none"
              placeholder="A short intro about yourself..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="label">Phone Number</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="input-field"
                placeholder="0330 600 7684"
              />
            </div>
            <div>
              <label className="label">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="input-field"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="label">Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="input-field"
                placeholder="City, Country"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="label">Avatar Image</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={formData.avatar_url}
                  onChange={(e) => setFormData({ ...formData, avatar_url: e.target.value })}
                  placeholder="Image URL"
                  className="input-field flex-1"
                />
                <input
                  type="file"
                  ref={avatarInputRef}
                  onChange={(e) => handleFileUpload(e, 'avatar')}
                  accept="image/*"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => avatarInputRef.current?.click()}
                  disabled={uploading === 'avatar'}
                  className="btn-outline"
                >
                  {uploading === 'avatar' ? <Loader2 size={18} className="animate-spin" /> : <Upload size={18} />}
                </button>
              </div>
            </div>
            <div>
              <label className="label">CV/Resume URL</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={formData.cv_url}
                  onChange={(e) => setFormData({ ...formData, cv_url: e.target.value })}
                  placeholder="PDF URL"
                  className="input-field flex-1"
                />
                <input
                  type="file"
                  ref={cvInputRef}
                  onChange={(e) => handleFileUpload(e, 'cv')}
                  accept=".pdf"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => cvInputRef.current?.click()}
                  disabled={uploading === 'cv'}
                  className="btn-outline"
                >
                  {uploading === 'cv' ? <Loader2 size={18} className="animate-spin" /> : <Upload size={18} />}
                </button>
              </div>
            </div>
          </div>

          <h2 className="text-lg font-semibold text-neutral-900 pt-4 border-t border-neutral-100">Social Links</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="label">LinkedIn URL</label>
              <input
                type="url"
                value={formData.linkedin_url}
                onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
                className="input-field"
                placeholder="https://linkedin.com/in/..."
              />
            </div>
            <div>
              <label className="label">GitHub URL</label>
              <input
                type="url"
                value={formData.github_url}
                onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
                className="input-field"
                placeholder="https://github.com/..."
              />
            </div>
            <div>
              <label className="label">Instagram URL</label>
              <input
                type="url"
                value={formData.instagram_url}
                onChange={(e) => setFormData({ ...formData, instagram_url: e.target.value })}
                className="input-field"
                placeholder="https://instagram.com/..."
              />
            </div>
            <div>
              <label className="label">Facebook URL</label>
              <input
                type="url"
                value={formData.facebook_url}
                onChange={(e) => setFormData({ ...formData, facebook_url: e.target.value })}
                className="input-field"
                placeholder="https://facebook.com/..."
              />
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
              {saving ? (
                'Saving...'
              ) : (
                <>
                  <Save size={18} className="mr-2" />
                  Save Profile
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminProfile;