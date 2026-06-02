import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Brain, BookA, PieChart } from 'lucide-react';

const TopicSelect = () => {
  const topics = [
    { id: 'QUANTITATIVE', name: 'Quantitative Aptitude', icon: <Calculator className="w-8 h-8" />, desc: 'Math, numbers, and calculations' },
    { id: 'LOGICAL', name: 'Logical Reasoning', icon: <Brain className="w-8 h-8" />, desc: 'Patterns, puzzles, and logic' },
    { id: 'VERBAL', name: 'Verbal Ability', icon: <BookA className="w-8 h-8" />, desc: 'Grammar, vocab, and comprehension' },
    { id: 'DATA_INTERPRETATION', name: 'Data Interpretation', icon: <PieChart className="w-8 h-8" />, desc: 'Charts, graphs, and tables' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Practice Mode</h1>
        <p className="text-slate-400">Select a topic to start untimed practice with instant feedback.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {topics.map((topic) => (
          <Link key={topic.id} to={`/practice/${topic.id}`}>
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-blue-500/50 hover:bg-slate-800/80 transition-all cursor-pointer group h-full">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-slate-700/50 rounded-lg text-blue-400 group-hover:bg-blue-500/20 group-hover:text-blue-500 transition-colors">
                  {topic.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-200 group-hover:text-white mb-1 transition-colors">{topic.name}</h3>
                  <p className="text-sm text-slate-400">{topic.desc}</p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TopicSelect;
