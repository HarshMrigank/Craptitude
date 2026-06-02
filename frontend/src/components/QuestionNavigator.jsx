import React from 'react';

const QuestionNavigator = ({ questions, currentIndex, setCurrentIndex, answers, markedForReview }) => {
  return (
    <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 h-full">
      <h3 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wider">Question Palette</h3>
      <div className="grid grid-cols-5 gap-2">
        {questions.map((_, index) => {
          let statusClass = "bg-slate-700 text-slate-300 border-slate-600 hover:bg-slate-600"; // unattempted
          
          if (currentIndex === index) {
            statusClass = "bg-blue-600 text-white border-blue-500 ring-2 ring-blue-500/50"; // active
          } else if (markedForReview[index]) {
            statusClass = "bg-purple-600 text-white border-purple-500"; // review
          } else if (answers[index]) {
            statusClass = "bg-emerald-600 text-white border-emerald-500"; // answered
          }

          return (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-10 h-10 rounded-lg border text-sm font-medium transition-all ${statusClass}`}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
      
      <div className="mt-8 space-y-3 text-xs text-slate-400">
        <div className="flex items-center"><div className="w-3 h-3 rounded bg-emerald-600 mr-2"></div> Answered</div>
        <div className="flex items-center"><div className="w-3 h-3 rounded bg-purple-600 mr-2"></div> Marked for Review</div>
        <div className="flex items-center"><div className="w-3 h-3 rounded bg-slate-700 border border-slate-600 mr-2"></div> Unattempted</div>
      </div>
    </div>
  );
};

export default QuestionNavigator;
