import React from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';

const STATE_CONFIG = {
  idle: {
    btnClass: 'bg-white text-slate-900 hover:bg-gray-200 shadow-md',
    icon: <Mic className="w-8 h-8" />,
    text: 'Tap to speak',
  },
  listening: {
    btnClass: 'bg-red-500 text-white mic-pulse shadow-lg shadow-red-500/50',
    icon: <Mic className="w-8 h-8" />,
    text: 'Listening...',
  },
  processing: {
    btnClass: 'bg-yellow-500 text-white opacity-80 cursor-wait shadow-lg shadow-yellow-500/20',
    icon: <Loader2 className="w-8 h-8 animate-spin" />,
    text: 'Thinking...',
  },
  speaking: {
    btnClass: 'bg-blue-500 text-white hover:bg-blue-600 shadow-lg shadow-blue-500/50',
    icon: <MicOff className="w-8 h-8" />,
    text: 'Speaking...',
  },
};

export default function Controls({ appState, onStartListening, onStopListening }) {
  const config = STATE_CONFIG[appState] || STATE_CONFIG.idle;

  const handleClick = () => {
    if (appState === 'listening') onStopListening();
    else if (appState !== 'processing') onStartListening();
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <button 
        onClick={handleClick}
        disabled={appState === 'processing'}
        className={`p-4 rounded-full transition-all duration-300 relative focus:outline-none ${config.btnClass}`}
        aria-label={config.text}
      >
        {config.icon}
      </button>
      
      <p className="text-sm text-slate-400 font-medium h-4 transition-opacity duration-300">
        {config.text}
      </p>
    </div>
  );
}
