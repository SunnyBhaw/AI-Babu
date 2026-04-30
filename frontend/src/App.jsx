import React, { useState } from 'react';
import Avatar from './components/Avatar';
import Controls from './components/Controls';
import Subtitles from './components/Subtitles';
import { useAudioEngine } from './hooks/useAudioEngine';
import { sendChatMessage } from './services/api';

export default function App() {
  const [appState, setAppState] = useState('idle');
  const [subtitle, setSubtitle] = useState({ text: '', author: 'user' });
  const [conversationId, setConversationId] = useState(null);

  const updateSubtitle = (text, author) => setSubtitle({ text, author });

  const { isSupported, startListening, stopListening, speakText } = useAudioEngine({
    onStateChange: setAppState,
    onTranscriptChange: (text) => updateSubtitle(text, 'user'),
    onFinalTranscript: async (text) => {
      updateSubtitle(text, 'user');
      setAppState('processing');
      
      try {
        const data = await sendChatMessage(text, conversationId);
        if (data.conversationId) setConversationId(data.conversationId);
        
        updateSubtitle(data.reply, 'assistant');
        speakText(data.reply, () => setAppState('idle'));
      } catch (error) {
        console.error("Chat flow error", error);
        const errMsg = "Sorry, I'm having trouble responding right now.";
        updateSubtitle(errMsg, 'assistant');
        speakText(errMsg, () => setAppState('idle'));
      }
    }
  });

  if (!isSupported) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <p>This application requires the Web Speech API (Google Chrome recommended).</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-white font-sans overflow-hidden">
      <main className="flex-1 flex flex-col items-center justify-center p-4 space-y-12 max-w-5xl mx-auto w-full z-10">
        <Avatar appState={appState} />
        <Subtitles text={subtitle.text} author={subtitle.author} />
      </main>

      <footer className="pb-12 pt-6 shrink-0 z-20">
        <Controls 
          appState={appState}
          onStartListening={() => {
            updateSubtitle('', 'user');
            startListening();
          }}
          onStopListening={stopListening}
        />
      </footer>
    </div>
  );
}
