import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AdminSidebar from '../components/admin/AdminSidebar';
import AdminDashboard from '../components/admin/AdminDashboard';
import AdminProjects from '../components/admin/AdminProjects';
import AdminSkills from '../components/admin/AdminSkills';
import AdminExperience from '../components/admin/AdminExperience';
import AdminEducation from '../components/admin/AdminEducation';
import AdminCertifications from '../components/admin/AdminCertifications';
import AdminProfile from '../components/admin/AdminProfile';
import AdminMessages from '../components/admin/AdminMessages';

type Tab = 'dashboard' | 'profile' | 'projects' | 'skills' | 'experience' | 'education' | 'certifications' | 'messages';

function Admin() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-100">
        <div className="text-neutral-600">Loading...</div>
      </div>
    );
  }

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'profile':
        return <AdminProfile />;
      case 'projects':
        return <AdminProjects />;
      case 'skills':
        return <AdminSkills />;
      case 'experience':
        return <AdminExperience />;
      case 'education':
        return <AdminEducation />;
      case 'certifications':
        return <AdminCertifications />;
      case 'messages':
        return <AdminMessages />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-100 flex">
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSignOut={handleSignOut}
      />

      <main className="flex-1 overflow-auto">
        <div className="p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">{renderContent()}</div>
        </div>
      </main>
    </div>
  );
}

export default Admin;
