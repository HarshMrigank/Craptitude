import React from 'react';

const StatsCard = ({ title, value, icon, description }) => {
  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-slate-600 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-slate-400 font-medium">{title}</h3>
        <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
          {icon}
        </div>
      </div>
      <div className="text-3xl font-bold text-white mb-1">{value}</div>
      {description && <p className="text-sm text-slate-500">{description}</p>}
    </div>
  );
};

export default StatsCard;
