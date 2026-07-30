import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage, RecommendationItem } from '../types';
import { RecommendationCard } from './RecommendationCard';
import {
  Mic,
  MicOff,
  Send,
  Sparkles,
  Volume2,
  Bot,
  User,
  Zap,
  CheckCircle,
  HelpCircle,
  Loader2,
  Clock,
  ChevronRight
} from 'lucide-react';

interface ChatAdvisorProps {
  messages: ChatMessage[];
  onSendMessage: (text: string, isVoice?: boolean) => void;
  isLoading: boolean;
  onSelectProductForQuote: (productName: string) => void;
  onSpeakMessage?: (text: string) => void;
}

export const ChatAdvisor: React.FC<ChatAdvisorProps> = ({
  messages,
  onSendMessage,
  isLoading,
  onSelectProductForQuote,
  onSpeakMessage,
}) => {
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [speechTranscript, setSpeechTranscript] = useState('');
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const timerRef = useRef<any>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, speechTranscript]);

  // Voice recording timer
  useEffect(() => {
    if (isListening) {
      setRecordingSeconds(0);
      timerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setRecordingSeconds(0);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isListening]);

  // Web Speech API initialization
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setSpeechTranscript(currentTranscript);
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleSpeechRecognition = () => {
    if (!recognitionRef.current) {
      alert('Web Speech Recognition is not supported in this browser. Please type your requirements or ensure browser permissions are granted.');
      return;
    }

    if (isListening) {
      // Stop recognition and send transcript
      recognitionRef.current.stop();
      setIsListening(false);
      if (speechTranscript.trim()) {
        onSendMessage(speechTranscript.trim(), true);
        setSpeechTranscript('');
      }
    } else {
      // Start recognition
      setSpeechTranscript('');
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.error('Failed to start speech recognition:', err);
      }
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      const textToSend = speechTranscript.trim() || inputText.trim();
      if (textToSend) {
        onSendMessage(textToSend, true);
        setSpeechTranscript('');
        setInputText('');
      }
      return;
    }

    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText.trim(), false);
    setInputText('');
  };

  const quickPrompts = [
    'I need 10 hours of home backup for fridge & AC in USA',
    'Looking for a portable lithium generator for camping',
    'Power station for high-powered construction tools',
    'Three-phase hybrid solar system for a commercial factory',
    'Emergency generator for site office & remote monitoring'
  ];

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      
      {/* Advisor Top Bar */}
      <div className="bg-[#003B8E] text-white px-5 py-3.5 flex items-center justify-between border-b border-[#003B8E]/20">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
              <Bot className="w-5 h-5 text-[#F7941D]" />
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#003B8E]"></span>
          </div>
          <div>
            <h2 className="font-bold text-sm tracking-wide flex items-center space-x-1.5">
              <span>Sunpower AI Energy Advisor</span>
              <Sparkles className="w-3.5 h-3.5 text-[#F7941D]" />
            </h2>
            <p className="text-[11px] text-white/80">
              Live Voice & Text Requirement Analysis
            </p>
          </div>
        </div>

        {/* Quick Help Badge */}
        <div className="hidden sm:flex items-center space-x-1.5 bg-white/10 px-3 py-1 rounded-full text-xs font-medium text-white/90">
          <Zap className="w-3.5 h-3.5 text-[#F7941D]" />
          <span>Real-time Form Extraction</span>
        </div>
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-slate-50/50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${
              msg.sender === 'user' ? 'items-end' : 'items-start'
            }`}
          >
            <div className="flex items-start space-x-2 max-w-[92%] sm:max-w-[85%]">
              {msg.sender === 'advisor' && (
                <div className="w-7 h-7 rounded-full bg-[#003B8E] flex-shrink-0 flex items-center justify-center text-white mt-1 shadow-xs">
                  <Bot className="w-4 h-4 text-[#F7941D]" />
                </div>
              )}

              <div>
                <div
                  className={`rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-2xs ${
                    msg.sender === 'user'
                      ? 'bg-[#003B8E] text-white rounded-br-none'
                      : 'bg-white text-slate-800 border border-slate-200/90 rounded-bl-none'
                  }`}
                >
                  {/* Voice input indicator */}
                  {msg.isVoiceInput && (
                    <div className="flex items-center space-x-1 text-[10px] opacity-80 mb-1">
                      <Mic className="w-3 h-3 text-[#F7941D]" />
                      <span>Voice Transcribed Input</span>
                    </div>
                  )}

                  {/* Message Body */}
                  <p className="whitespace-pre-wrap">{msg.text}</p>

                  {/* Recommendations Cards Block */}
                  {msg.recommendations && msg.recommendations.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-slate-200/60 space-y-3">
                      <div className="flex items-center space-x-1.5 text-xs font-bold text-[#003B8E]">
                        <Zap className="w-4 h-4 text-[#F7941D]" />
                        <span>Recommended Product Match:</span>
                      </div>
                      {msg.recommendations.map((rec, idx) => (
                        <RecommendationCard
                          key={idx}
                          item={rec}
                          onSelectQuote={onSelectProductForQuote}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Message Timestamp & TTS Speaker Button */}
                <div
                  className={`flex items-center space-x-2 mt-1 px-1 text-[10px] text-slate-400 ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <span>{msg.timestamp}</span>

                  {msg.sender === 'advisor' && onSpeakMessage && (
                    <button
                      onClick={() => onSpeakMessage(msg.text)}
                      className="hover:text-[#003B8E] transition-colors p-0.5 rounded"
                      title="Read aloud with AI voice"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-slate-400 hover:text-[#003B8E]" />
                    </button>
                  )}
                </div>
              </div>

              {msg.sender === 'user' && (
                <div className="w-7 h-7 rounded-full bg-[#F7941D] flex-shrink-0 flex items-center justify-center text-white mt-1 shadow-xs">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-center space-x-2 text-slate-500 text-xs py-2 px-3 bg-white rounded-xl border border-slate-200 max-w-xs animate-pulse">
            <Loader2 className="w-4 h-4 text-[#003B8E] animate-spin" />
            <span>AI Advisor is evaluating your energy profile...</span>
          </div>
        )}

        {/* Real-Time Voice Recording Transcript Overlay */}
        {isListening && (
          <div className="p-4 bg-[#003B8E]/5 border border-[#003B8E]/30 rounded-2xl animate-pulse space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#003B8E]">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F7941D] animate-ping"></span>
                <span>Listening to Voice Requirement...</span>
              </div>
              <span className="text-slate-500 font-mono">00:0{recordingSeconds}s</span>
            </div>
            <p className="text-sm font-medium text-slate-700 italic bg-white p-3 rounded-xl border border-slate-200">
              "{speechTranscript || 'Speak your energy needs naturally...'}"
            </p>
            <p className="text-[11px] text-slate-500 text-right">
              Tap the large blue microphone button again to send
            </p>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Discovery Suggestion Tags */}
      <div className="px-4 py-2 bg-slate-100/70 border-t border-slate-200/80">
        <p className="text-[11px] font-semibold text-slate-500 mb-1.5 flex items-center space-x-1">
          <HelpCircle className="w-3 h-3 text-[#F7941D]" />
          <span>Quick Requirement Prompts:</span>
        </p>
        <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
          {quickPrompts.map((prompt, index) => (
            <button
              key={index}
              onClick={() => onSendMessage(prompt, false)}
              disabled={isLoading || isListening}
              className="flex-shrink-0 text-xs bg-white text-slate-700 hover:text-[#003B8E] hover:border-[#003B8E]/40 border border-slate-200 px-3 py-1.5 rounded-xl transition-all shadow-2xs whitespace-nowrap"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Input Form & Large Circular Blue Microphone Button */}
      <form
        onSubmit={handleFormSubmit}
        className="p-3 sm:p-4 bg-white border-t border-slate-200 flex items-center space-x-3"
      >
        {/* Large Circular Blue Microphone Button with Orange Pulse Animation */}
        <div className="relative flex-shrink-0">
          {/* Animated Orange Pulse Ring while listening */}
          {isListening && (
            <>
              <span className="absolute -inset-2 rounded-full bg-[#F7941D]/30 animate-ping"></span>
              <span className="absolute -inset-1 rounded-full bg-[#F7941D]/50 animate-pulse"></span>
            </>
          )}

          <button
            type="button"
            onClick={toggleSpeechRecognition}
            className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-md ${
              isListening
                ? 'bg-[#F7941D] text-white ring-4 ring-[#F7941D]/40 scale-105'
                : 'bg-[#003B8E] hover:bg-[#002f73] text-white hover:scale-105'
            }`}
            title={isListening ? 'Stop Listening & Send' : 'Speak Requirements (Voice Mode)'}
          >
            {isListening ? (
              <MicOff className="w-6 h-6 animate-pulse" />
            ) : (
              <Mic className="w-6 h-6 text-[#F7941D]" />
            )}
          </button>
        </div>

        {/* Text Input Box */}
        <div className="flex-1 relative">
          <input
            type="text"
            value={isListening ? speechTranscript : inputText}
            onChange={(e) => {
              if (!isListening) setInputText(e.target.value);
            }}
            placeholder={
              isListening
                ? 'Listening to your voice...'
                : 'Type or speak your energy requirement...'
            }
            disabled={isLoading}
            className="w-full bg-slate-50 border border-slate-300 focus:border-[#003B8E] focus:ring-2 focus:ring-[#003B8E]/20 rounded-xl py-2.5 px-4 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all"
          />
        </div>

        {/* Send Button */}
        <button
          type="submit"
          disabled={isLoading || (!inputText.trim() && !speechTranscript.trim())}
          className="w-11 h-11 rounded-xl bg-[#003B8E] hover:bg-[#002f73] disabled:bg-slate-300 text-white flex items-center justify-center transition-all shadow-xs flex-shrink-0"
          title="Send Requirement"
        >
          <Send className="w-5 h-5 text-[#F7941D]" />
        </button>
      </form>
    </div>
  );
};
