import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Clock, BarChart2, ShieldAlert } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Sidebar = () => {
  const { user } = useAuth();
  
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-5 h-5 mr-3" /> },
    { name: 'Practice', path: '/practice', icon: <BookOpen className="w-5 h-5 mr-3" /> },
    { name: 'Assessments', path: '/tests', icon: <Clock className="w-5 h-5 mr-3" /> },
    { name: 'Analytics', path: '/analytics', icon: <BarChart2 className="w-5 h-5 mr-3" /> },
  ];

  if (user?.role === 'ADMIN') {
    navItems.push({ name: 'Admin', path: '/admin', icon: <ShieldAlert className="w-5 h-5 mr-3" /> });
  }

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 min-h-[calc(100vh-69px)] py-6 flex flex-col">
      <div className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive 
                  ? 'bg-blue-600/10 text-blue-500' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`
            }
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
