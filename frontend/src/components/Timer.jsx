import React from 'react';
import { formatTime } from '../utils/formatTime';
import { Clock } from 'lucide-react';

const Timer = ({ seconds, totalSeconds }) => {
  const isLowTime = seconds < 60; // Less than 1 minute

  return (
    <div className={`flex items-center px-4 py-2 rounded-lg font-mono text-lg font-bold transition-colors ${isLowTime ? 'bg-red-500/20 text-red-500 animate-pulse' : 'bg-slate-800 text-slate-200'}`}>
      <Clock className={`w-5 h-5 mr-2 ${isLowTime ? 'text-red-500' : 'text-slate-400'}`} />
      {formatTime(seconds)}
    </div>
  );
};

export default Timer;
