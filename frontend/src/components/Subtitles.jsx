import React from 'react';

export default function Subtitles({ text, author }) {
  const isUser = author === 'user';

  return (
    <div className="max-w-2xl mx-auto w-full px-6 flex flex-col items-center justify-center min-h-[6rem] text-center transition-opacity duration-300">
      {text && (
        <>
          <span className={`text-xs uppercase tracking-wider font-bold mb-2 ${isUser ? 'text-gray-400' : 'text-blue-400'}`}>
            {isUser ? 'You' : 'Babu'}
          </span>
          <p className="text-xl md:text-2xl font-light text-slate-100 leading-relaxed">
            {text}
          </p>
        </>
      )}
    </div>
  );
}
