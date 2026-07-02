import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  FolderOpen,
  Wrench,
  Briefcase,
  GraduationCap,
  Award,
  MessageSquare,
  LogOut,
  ArrowLeft,
} from 'lucide-react';

type Tab = 'dashboard' | 'profile' | 'projects' | 'skills' | 'experience' | 'education' | 'certifications' | 'messages';

interface AdminSidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  onSignOut: () => void;
}

const menuItems = [
  { id: 'dashboard' as Tab, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'profile' as Tab, label: 'Profile & Hero', icon: User },
  { id: 'projects' as Tab, label: 'Projects', icon: FolderOpen },
  { id: 'skills' as Tab, label: 'Skills', icon: Wrench },
  { id: 'experience' as Tab, label: 'Experience', icon: Briefcase },
  { id: 'education' as Tab, label: 'Education', icon: GraduationCap },
  { id: 'certifications' as Tab, label: 'Certifications', icon: Award },
  { id: 'messages' as Tab, label: 'Contact Messages', icon: MessageSquare },
];

function AdminSidebar({ activeTab, setActiveTab, onSignOut }: AdminSidebarProps) {
  return (
    <aside className="w-64 bg-neutral-900 text-white flex flex-col">
      <div className="p-4 border-b border-neutral-800">
        <Link to="/" className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors text-sm">
          <ArrowLeft size={16} />
          Back to Site
        </Link>
      </div>

      <div className="p-4 border-b border-neutral-800">
        <h1 className="text-lg font-semibold">Admin Panel</h1>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-600 text-white'
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              <Icon size={18} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-neutral-800">
        <button
          onClick={onSignOut}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
