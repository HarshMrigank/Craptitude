import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import StatsCard from '../../components/StatsCard';
import { Target, Award, Clock, BarChart2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();

  // Mock data
  const stats = [
    { title: 'Tests Taken', value: '12', icon: <Target className="w-6 h-6" />, desc: 'Total assessments completed' },
    { title: 'Avg Score', value: '76%', icon: <Award className="w-6 h-6" />, desc: 'Across all topics' },
    { title: 'Time Spent', value: '4.5h', icon: <Clock className="w-6 h-6" />, desc: 'In practice & tests' },
    { title: 'Accuracy', value: '82%', icon: <BarChart2 className="w-6 h-6" />, desc: 'Correct answer ratio' },
  ];

  const recentAttempts = [
    { id: 1, testName: 'Quantitative Basics', score: 85, date: '2023-10-25' },
    { id: 2, testName: 'Logical Reasoning Pro', score: 70, date: '2023-10-24' },
    { id: 3, testName: 'Verbal Ability 1', score: 92, date: '2023-10-22' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {user?.username}!</h1>
        <p className="text-slate-400">Here's an overview of your preparation journey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <StatsCard key={i} title={stat.title} value={stat.value} icon={stat.icon} description={stat.desc} />
        ))}
      </div>

      <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">Recent Activity</h2>
          <Link to="/analytics" className="text-sm text-blue-400 hover:text-blue-300">View Full History</Link>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700 text-slate-400 text-sm">
                <th className="pb-3 font-medium">Test Name</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium text-right">Score</th>
                <th className="pb-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {recentAttempts.map((attempt) => (
                <tr key={attempt.id} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
                  <td className="py-4 text-slate-200 font-medium">{attempt.testName}</td>
                  <td className="py-4 text-slate-400">{attempt.date}</td>
                  <td className="py-4 text-right">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${attempt.score >= 80 ? 'bg-emerald-500/10 text-emerald-500' : attempt.score >= 60 ? 'bg-yellow-500/10 text-yellow-500' : 'bg-red-500/10 text-red-500'}`}>
                      {attempt.score}%
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <Link to={`/results/${attempt.id}`} className="text-blue-400 hover:text-blue-300 font-medium">Review</Link>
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

export default Dashboard;
