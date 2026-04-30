import { useState, useEffect, useRef, useCallback } from 'react';

export function useAudioEngine({ onStateChange, onTranscriptChange, onFinalTranscript }) {
  const [isSupported, setIsSupported] = useState(false);
  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  // Keep stable reference to latest callbacks to avoid stale closures
  const cb = useRef({ onStateChange, onTranscriptChange, onFinalTranscript });
  useEffect(() => { cb.current = { onStateChange, onTranscriptChange, onFinalTranscript }; });

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    setIsSupported(true);
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      const results = Array.from(event.results).slice(event.resultIndex);
      const final = results.filter(r => r.isFinal).map(r => r[0].transcript).join('');
      const interim = results.filter(r => !r.isFinal).map(r => r[0].transcript).join('');

      if (interim) cb.current.onTranscriptChange(interim);
      if (final) {
        recognition.stop();
        cb.current.onFinalTranscript(final.trim());
      }
    };

    recognition.onerror = (e) => {
      console.error('Speech error:', e.error);
      if (e.error === 'no-speech') recognition.stop();
      cb.current.onStateChange('idle');
    };

    recognitionRef.current = recognition;
  }, []);

  const startListening = useCallback(() => {
    try {
      synthRef.current?.cancel();
      recognitionRef.current?.start();
      cb.current.onStateChange('listening');
    } catch (e) {
      console.warn('Recognition start failed:', e);
    }
  }, []);

  const stopListening = useCallback(() => recognitionRef.current?.stop(), []);
  
  const stopSpeaking = useCallback(() => {
    synthRef.current?.cancel();
    cb.current.onStateChange('idle');
  }, []);

  const speakText = useCallback((text, onEnd) => {
    synthRef.current?.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    
    utterance.onstart = () => cb.current.onStateChange('speaking');
    utterance.onend = utterance.onerror = () => onEnd?.();

    synthRef.current?.speak(utterance);
  }, []);

  return { isSupported, startListening, stopListening, speakText, stopSpeaking };
}
