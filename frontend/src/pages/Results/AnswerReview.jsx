import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';

const AnswerReview = () => {
  const { attemptId } = useParams();

  // Mock answers
  const answers = [
    {
      id: 1,
      text: "If a train 120 meters long passes a pole in 4 seconds, what is the speed of the train?",
      options: { A: "30 m/s", B: "40 m/s", C: "50 m/s", D: "60 m/s" },
      correctOption: "A",
      selectedOption: "A",
      explanation: "Speed = Distance / Time = 120 / 4 = 30 m/s."
    },
    {
      id: 2,
      text: "Find the missing number in the series: 2, 6, 12, 20, ?",
      options: { A: "28", B: "30", C: "32", D: "36" },
      correctOption: "B",
      selectedOption: "C",
      explanation: "The differences are 4, 6, 8. The next difference should be 10. 20 + 10 = 30."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 animate-in fade-in duration-500">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Answer Review</h1>
          <p className="text-slate-400">Review your mistakes and learn from the explanations.</p>
        </div>
        <Link to={`/results/${attemptId}`} className="flex items-center text-blue-400 hover:text-blue-300 font-medium">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Summary
        </Link>
      </div>

      <div className="space-y-8">
        {answers.map((ans, idx) => {
          const isCorrect = ans.selectedOption === ans.correctOption;
          const isUnattempted = !ans.selectedOption;

          return (
            <div key={ans.id} className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-lg">
              <div className={`px-6 py-3 border-b flex justify-between items-center ${isCorrect ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : isUnattempted ? 'bg-slate-700/50 border-slate-700 text-slate-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
                <span className="font-bold">Question {idx + 1}</span>
                <div className="flex items-center font-medium">
                  {isCorrect && <><CheckCircle2 className="w-5 h-5 mr-2" /> Correct</>}
                  {!isCorrect && !isUnattempted && <><XCircle className="w-5 h-5 mr-2" /> Incorrect</>}
                  {isUnattempted && 'Unattempted'}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-medium text-white mb-6">{ans.text}</h3>
                
                <div className="space-y-3 mb-6">
                  {Object.entries(ans.options).map(([key, value]) => {
                    let optionClass = "p-4 rounded-lg border flex items-center ";
                    
                    if (key === ans.correctOption) {
                      optionClass += "bg-emerald-500/10 border-emerald-500/50 text-emerald-400";
                    } else if (key === ans.selectedOption && !isCorrect) {
                      optionClass += "bg-red-500/10 border-red-500/50 text-red-400";
                    } else {
                      optionClass += "bg-slate-800 border-slate-700 text-slate-400 opacity-50";
                    }

                    return (
                      <div key={key} className={optionClass}>
                        <span className="font-bold mr-4 bg-slate-900/50 w-8 h-8 rounded flex items-center justify-center">{key}</span>
                        {value}
                        {key === ans.correctOption && <CheckCircle2 className="w-5 h-5 ml-auto text-emerald-500" />}
                        {key === ans.selectedOption && !isCorrect && <XCircle className="w-5 h-5 ml-auto text-red-500" />}
                      </div>
                    );
                  })}
                </div>

                <div className="bg-slate-700/30 p-4 rounded-lg border border-slate-700 text-sm">
                  <strong className="text-slate-300">Explanation: </strong>
                  <span className="text-slate-400">{ans.explanation}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AnswerReview;
