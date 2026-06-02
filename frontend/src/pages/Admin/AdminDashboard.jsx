import React from 'react';
import { Users, FileQuestion, BookOpen, Settings, Plus } from 'lucide-react';

const AdminDashboard = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-slate-400">Manage questions, tests, and platform users.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition flex items-center shadow-lg shadow-blue-500/20">
          <Plus className="w-5 h-5 mr-2" /> Add Content
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { title: 'Total Users', value: '1,248', icon: <Users className="w-6 h-6" /> },
          { title: 'Questions Bank', value: '4,500', icon: <FileQuestion className="w-6 h-6" /> },
          { title: 'Active Tests', value: '24', icon: <BookOpen className="w-6 h-6" /> },
          { title: 'System Health', value: '99.9%', icon: <Settings className="w-6 h-6" /> },
        ].map((stat, i) => (
          <div key={i} className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <div className="flex items-center justify-between mb-4 text-slate-400">
              <span className="font-medium">{stat.title}</span>
              {stat.icon}
            </div>
            <div className="text-3xl font-bold text-white">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
        <h2 className="text-xl font-bold text-white mb-6">Recent Users</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700 text-slate-400 text-sm">
                <th className="pb-3 font-medium">Username</th>
                <th className="pb-3 font-medium">Email</th>
                <th className="pb-3 font-medium">Joined Date</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { name: 'johndoe', email: 'john@example.com', date: '2023-10-25', status: 'Active' },
                { name: 'janedoe', email: 'jane@example.com', date: '2023-10-24', status: 'Active' },
                { name: 'mike_smith', email: 'mike@example.com', date: '2023-10-23', status: 'Inactive' },
              ].map((user, i) => (
                <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
                  <td className="py-4 text-slate-200 font-medium">{user.name}</td>
                  <td className="py-4 text-slate-400">{user.email}</td>
                  <td className="py-4 text-slate-400">{user.date}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-700 text-slate-400'}`}>
                      {user.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
