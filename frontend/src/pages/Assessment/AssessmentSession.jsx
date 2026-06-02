import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTimer } from '../../hooks/useTimer';
import Timer from '../../components/Timer';
import QuestionNavigator from '../../components/QuestionNavigator';
import { Bookmark, BookmarkCheck, ChevronLeft, ChevronRight, Send } from 'lucide-react';

const AssessmentSession = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  
  // Mock test
  const [questions] = useState(Array(15).fill(null).map((_, i) => ({
    id: i + 1,
    text: `Sample quantitative question ${i + 1} for the assessment?`,
    options: { A: "Option 1", B: "Option 2", C: "Option 3", D: "Option 4" }
  })));
  
  const testDurationSeconds = 10 * 60; // 10 minutes
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [markedForReview, setMarkedForReview] = useState({});

  const handleSubmit = () => {
    // In real app: API call to submit answers
    navigate(`/results/${testId}`);
  };

  const { seconds } = useTimer(testDurationSeconds, handleSubmit);

  const question = questions[currentIndex];

  const handleOptionSelect = (optKey) => {
    setAnswers({ ...answers, [currentIndex]: optKey });
  };

  const toggleReview = () => {
    setMarkedForReview({ ...markedForReview, [currentIndex]: !markedForReview[currentIndex] });
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) setCurrentIndex(c => c + 1);
  };

  const prevQuestion = () => {
    if (currentIndex > 0) setCurrentIndex(c => c - 1);
  };

  return (
    <div className="h-screen flex flex-col bg-slate-950">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-white">Quantitative Speed Test</h1>
        <div className="flex items-center space-x-6">
          <Timer seconds={seconds} totalSeconds={testDurationSeconds} />
          <button onClick={handleSubmit} className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-medium transition flex items-center">
            <Send className="w-4 h-4 mr-2" /> Submit Test
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden flex">
        {/* Left Side - Question */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
              <span className="text-lg font-medium text-slate-400">Question {currentIndex + 1} of {questions.length}</span>
              <button 
                onClick={toggleReview}
                className={`flex items-center px-3 py-1.5 rounded-md text-sm font-medium transition ${markedForReview[currentIndex] ? 'bg-purple-500/20 text-purple-400' : 'text-slate-400 hover:bg-slate-800'}`}
              >
                {markedForReview[currentIndex] ? <BookmarkCheck className="w-4 h-4 mr-2" /> : <Bookmark className="w-4 h-4 mr-2" />}
                {markedForReview[currentIndex] ? 'Marked for Review' : 'Mark for Review'}
              </button>
            </div>

            <h2 className="text-2xl font-medium text-white mb-8 leading-relaxed">{question.text}</h2>

            <div className="space-y-4">
              {Object.entries(question.options).map(([key, value]) => {
                const isSelected = answers[currentIndex] === key;
                return (
                  <button
                    key={key}
                    onClick={() => handleOptionSelect(key)}
                    className={`w-full text-left p-5 rounded-xl border transition-all duration-200 flex items-center ${isSelected ? 'bg-blue-600/10 border-blue-500 ring-1 ring-blue-500 text-blue-100' : 'bg-slate-800/50 border-slate-700 hover:bg-slate-800 text-slate-300'}`}
                  >
                    <span className={`font-bold mr-4 w-8 h-8 rounded flex items-center justify-center ${isSelected ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-400'}`}>{key}</span>
                    {value}
                  </button>
                );
              })}
            </div>

            <div className="mt-12 flex justify-between">
              <button 
                onClick={prevQuestion}
                disabled={currentIndex === 0}
                className="flex items-center px-6 py-3 rounded-lg font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                <ChevronLeft className="w-5 h-5 mr-2" /> Previous
              </button>
              
              <button 
                onClick={nextQuestion}
                disabled={currentIndex === questions.length - 1}
                className="flex items-center px-6 py-3 rounded-lg font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Next <ChevronRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side - Palette */}
        <div className="w-80 border-l border-slate-800 bg-slate-900 p-6 overflow-y-auto">
          <QuestionNavigator 
            questions={questions}
            currentIndex={currentIndex}
            setCurrentIndex={setCurrentIndex}
            answers={answers}
            markedForReview={markedForReview}
          />
        </div>
      </div>
    </div>
  );
};

export default AssessmentSession;
