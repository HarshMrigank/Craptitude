import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, XCircle, MinusCircle, Clock, Target, ArrowRight } from 'lucide-react';

const ResultSummary = () => {
  const { attemptId } = useParams();

  // Mock Result
  const result = {
    testName: "Quantitative Speed Test",
    score: 12,
    totalMarks: 15,
    accuracy: 80,
    correctCount: 12,
    wrongCount: 3,
    unattemptedCount: 0,
    timeTakenSeconds: 540, // 9 mins
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center pb-8 border-b border-slate-800">
        <h1 className="text-3xl font-bold text-white mb-2">Test Completed</h1>
        <p className="text-slate-400 text-lg">{result.testName}</p>
      </div>

      <div className="bg-slate-800 rounded-2xl border border-slate-700 p-8 shadow-xl flex flex-col items-center">
        <div className="relative w-48 h-48 flex items-center justify-center mb-8">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" className="stroke-slate-700 stroke-[8] fill-none" />
            <circle cx="50" cy="50" r="45" className="stroke-emerald-500 stroke-[8] fill-none transition-all duration-1000 ease-out" strokeDasharray={`${result.accuracy * 2.82} 282`} />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-4xl font-bold text-white">{result.score}</span>
            <span className="text-slate-400 text-sm">/ {result.totalMarks}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
          <div className="bg-slate-900/50 p-4 rounded-xl text-center">
            <Target className="w-6 h-6 text-blue-500 mx-auto mb-2" />
            <div className="text-sm text-slate-400 mb-1">Accuracy</div>
            <div className="text-xl font-bold text-white">{result.accuracy}%</div>
          </div>
          <div className="bg-emerald-500/10 p-4 rounded-xl text-center">
            <CheckCircle2 className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
            <div className="text-sm text-emerald-500/80 mb-1">Correct</div>
            <div className="text-xl font-bold text-emerald-400">{result.correctCount}</div>
          </div>
          <div className="bg-red-500/10 p-4 rounded-xl text-center">
            <XCircle className="w-6 h-6 text-red-500 mx-auto mb-2" />
            <div className="text-sm text-red-500/80 mb-1">Incorrect</div>
            <div className="text-xl font-bold text-red-400">{result.wrongCount}</div>
          </div>
          <div className="bg-slate-700/30 p-4 rounded-xl text-center">
            <Clock className="w-6 h-6 text-slate-400 mx-auto mb-2" />
            <div className="text-sm text-slate-400 mb-1">Time Taken</div>
            <div className="text-xl font-bold text-white">{Math.floor(result.timeTakenSeconds / 60)}m {result.timeTakenSeconds % 60}s</div>
          </div>
        </div>
      </div>

      <div className="flex justify-center space-x-4">
        <Link 
          to="/dashboard"
          className="px-6 py-3 rounded-lg font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 transition"
        >
          Back to Dashboard
        </Link>
        <Link 
          to={`/review/${attemptId}`}
          className="flex items-center px-6 py-3 rounded-lg font-medium text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition"
        >
          Review Answers <ArrowRight className="w-5 h-5 ml-2" />
        </Link>
      </div>
    </div>
  );
};

export default ResultSummary;
