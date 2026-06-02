import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, FileText, CheckCircle } from 'lucide-react';

const TestSelect = () => {
  const tests = [
    { id: 1, title: 'Full Aptitude Mock 1', questions: 30, duration: 30, type: 'ASSESSMENT', completed: false },
    { id: 2, title: 'Quantitative Speed Test', questions: 15, duration: 10, type: 'PRACTICE', completed: true },
    { id: 3, title: 'Logical Reasoning Evaluator', questions: 20, duration: 25, type: 'ASSESSMENT', completed: false },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Available Assessments</h1>
        <p className="text-slate-400">Take timed tests to simulate real exam environments.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {tests.map((test) => (
          <div key={test.id} className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col justify-between h-full hover:border-slate-600 transition">
            <div>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-white">{test.title}</h3>
                <span className={`px-2 py-1 text-xs font-medium rounded ${test.type === 'ASSESSMENT' ? 'bg-blue-500/10 text-blue-400' : 'bg-purple-500/10 text-purple-400'}`}>
                  {test.type}
                </span>
              </div>
              <div className="flex space-x-6 text-sm text-slate-400 mb-6">
                <div className="flex items-center"><FileText className="w-4 h-4 mr-2 text-slate-500" /> {test.questions} Questions</div>
                <div className="flex items-center"><Clock className="w-4 h-4 mr-2 text-slate-500" /> {test.duration} Minutes</div>
              </div>
            </div>
            
            <div className="flex justify-between items-center border-t border-slate-700/50 pt-4 mt-auto">
              {test.completed ? (
                <div className="flex items-center text-emerald-500 text-sm font-medium">
                  <CheckCircle className="w-4 h-4 mr-1" /> Completed
                </div>
              ) : (
                <div className="text-slate-500 text-sm font-medium">Not started</div>
              )}
              <Link 
                to={`/assessment/${test.id}`}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition"
              >
                Start Test
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestSelect;
