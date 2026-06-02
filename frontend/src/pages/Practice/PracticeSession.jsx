import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';

const PracticeSession = () => {
  const { topic } = useParams();
  const navigate = useNavigate();
  
  // Mock questions
  const [questions] = useState([
    {
      id: 1,
      text: "If a train 120 meters long passes a pole in 4 seconds, what is the speed of the train?",
      options: { A: "30 m/s", B: "40 m/s", C: "50 m/s", D: "60 m/s" },
      correctOption: "A",
      explanation: "Speed = Distance / Time = 120 / 4 = 30 m/s."
    },
    {
      id: 2,
      text: "Find the missing number in the series: 2, 6, 12, 20, ?",
      options: { A: "28", B: "30", C: "32", D: "36" },
      correctOption: "B",
      explanation: "The differences are 4, 6, 8. The next difference should be 10. 20 + 10 = 30."
    }
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const question = questions[currentIndex];
  const isCorrect = selectedOption === question.correctOption;

  const handleOptionSelect = (optKey) => {
    if (showExplanation) return;
    setSelectedOption(optKey);
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(c => c + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('/practice')} className="flex items-center text-slate-400 hover:text-white transition">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Topics
        </button>
        <div className="text-sm font-medium text-slate-400">
          Question {currentIndex + 1} of {questions.length}
        </div>
      </div>

      <div className="bg-slate-800 p-6 md:p-8 rounded-xl border border-slate-700 shadow-lg">
        <div className="flex items-start justify-between mb-6">
          <h2 className="text-xl font-medium text-white leading-relaxed">{question.text}</h2>
        </div>

        <div className="space-y-3">
          {Object.entries(question.options).map(([key, value]) => {
            let btnClass = "w-full text-left p-4 rounded-lg border transition-all duration-200 flex items-center justify-between ";
            if (!showExplanation) {
              btnClass += "border-slate-600 bg-slate-700/30 hover:bg-slate-700 text-slate-300";
            } else {
              if (key === question.correctOption) {
                btnClass += "border-emerald-500 bg-emerald-500/10 text-emerald-400";
              } else if (key === selectedOption && !isCorrect) {
                btnClass += "border-red-500 bg-red-500/10 text-red-400";
              } else {
                btnClass += "border-slate-700 bg-slate-800 text-slate-500 opacity-50";
              }
            }

            return (
              <button
                key={key}
                onClick={() => handleOptionSelect(key)}
                className={btnClass}
                disabled={showExplanation}
              >
                <div className="flex items-center">
                  <span className="font-bold mr-4 bg-slate-800/50 w-8 h-8 rounded flex items-center justify-center">{key}</span>
                  {value}
                </div>
                {showExplanation && key === question.correctOption && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                {showExplanation && key === selectedOption && !isCorrect && <XCircle className="w-5 h-5 text-red-500" />}
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div className="mt-8 animate-in fade-in slide-in-from-top-4">
            <div className={`p-4 rounded-lg border ${isCorrect ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
              <h3 className={`font-bold mb-2 ${isCorrect ? 'text-emerald-400' : 'text-red-400'}`}>
                {isCorrect ? 'Correct!' : 'Incorrect'}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed"><span className="font-semibold text-slate-200">Explanation:</span> {question.explanation}</p>
            </div>
            
            <div className="mt-6 flex justify-end">
              <button 
                onClick={nextQuestion}
                disabled={currentIndex === questions.length - 1}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg font-medium transition"
              >
                Next Question
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PracticeSession;
