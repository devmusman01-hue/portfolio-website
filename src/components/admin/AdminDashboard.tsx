import { useProjects, useSkills, useExperience, useEducation, useCertifications, useContactMessages } from '../../hooks/usePortfolioData';
import { FolderOpen, Wrench, Briefcase, GraduationCap, Award, MessageSquare } from 'lucide-react';

function AdminDashboard() {
  const { projects } = useProjects();
  const { skills } = useSkills();
  const { experience } = useExperience();
  const { education } = useEducation();
  const { certifications } = useCertifications();
  const { messages } = useContactMessages();

  const stats = [
    { label: 'Projects', count: projects.length, icon: FolderOpen, color: 'bg-blue-50 text-blue-600' },
    { label: 'Skills', count: skills.length, icon: Wrench, color: 'bg-green-50 text-green-600' },
    { label: 'Experience', count: experience.length, icon: Briefcase, color: 'bg-amber-50 text-amber-600' },
    { label: 'Education', count: education.length, icon: GraduationCap, color: 'bg-purple-50 text-purple-600' },
    { label: 'Certifications', count: certifications.length, icon: Award, color: 'bg-pink-50 text-pink-600' },
    { label: 'Messages', count: messages.filter(m => !m.read).length, icon: MessageSquare, color: 'bg-red-50 text-red-600' },
  ];

  const recentMessages = messages.slice(0, 3);

  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="card p-4">
              <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center mb-3`}>
                <Icon size={20} />
              </div>
              <p className="text-2xl font-bold text-neutral-900">{stat.count}</p>
              <p className="text-sm text-neutral-500">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">Quick Links</h2>
          <div className="space-y-2">
            <p className="text-neutral-600 text-sm">
              Use the sidebar to navigate between different sections and manage your portfolio content.
            </p>
            <ul className="text-sm text-neutral-600 space-y-1 mt-4">
              <li>• Update your profile information and social links</li>
              <li>• Add, edit, or remove projects</li>
              <li>• Manage skills by category</li>
              <li>• Update work experience and education</li>
              <li>• View contact form submissions</li>
            </ul>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">Recent Messages</h2>
          {recentMessages.length === 0 ? (
            <p className="text-neutral-500 text-sm">No messages yet</p>
          ) : (
            <div className="space-y-3">
              {recentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-3 rounded-lg ${msg.read ? 'bg-neutral-50' : 'bg-primary-50 border border-primary-100'}`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-medium text-neutral-900 text-sm">{msg.name}</p>
                    <span className="text-xs text-neutral-500">
                      {new Date(msg.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600 truncate">{msg.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
