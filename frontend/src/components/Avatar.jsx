import React from 'react';

const STATE_CONFIG = {
  idle: {
    containerClass: 'border-slate-700 avatar-idle',
    headColor: '#334155',
    eyeRadius: '4',
    mouth: <path d="M 35 65 Q 50 70 65 65" stroke="#e2e8f0" strokeWidth="3" fill="transparent" strokeLinecap="round" className="transition-all duration-300" />
  },
  listening: {
    containerClass: 'border-red-500/50 avatar-listening',
    headColor: '#334155',
    eyeRadius: '4',
    mouth: <path d="M 40 65 Q 50 68 60 65" stroke="#f87171" strokeWidth="4" fill="transparent" strokeLinecap="round" className="transition-all duration-300" />
  },
  processing: {
    containerClass: 'border-slate-700 avatar-processing',
    headColor: '#475569',
    eyeRadius: '2',
    mouth: <path d="M 45 65 L 55 65" stroke="#e2e8f0" strokeWidth="3" fill="transparent" strokeLinecap="round" className="transition-all duration-300" />
  },
  speaking: {
    containerClass: 'border-blue-500/50 shadow-[0_0_40px_rgba(59,130,246,0.3)] avatar-speaking',
    headColor: '#334155',
    eyeRadius: '4',
    mouth: <ellipse cx="50" cy="65" rx="8" ry="10" fill="#60a5fa" className="animate-pulse transition-all duration-300" />
  }
};

export default function Avatar({ appState }) {
  const config = STATE_CONFIG[appState] || STATE_CONFIG.idle;

  return (
    <div className="relative flex items-center justify-center w-64 h-64 md:w-80 md:h-80 mx-auto">
      <div className={`w-full h-full transition-all duration-500 rounded-full bg-slate-800 border-4 flex items-center justify-center ${config.containerClass}`}>
        <svg viewBox="0 0 100 100" className="w-3/4 h-3/4 text-white drop-shadow-xl">
          <circle cx="50" cy="50" r="40" fill={config.headColor} className="transition-colors duration-500" />
          <circle cx="35" cy="40" r={config.eyeRadius} fill="#e2e8f0" className="transition-all duration-300" />
          <circle cx="65" cy="40" r={config.eyeRadius} fill="#e2e8f0" className="transition-all duration-300" />
          {config.mouth}
        </svg>
      </div>
    </div>
  );
}
