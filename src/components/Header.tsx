import React from 'react';
import { Sun, ShieldCheck, RefreshCw, Volume2, VolumeX, FileText, MessageSquare } from 'lucide-react';

interface HeaderProps {
  activeMobileTab: 'chat' | 'form';
  setActiveMobileTab: (tab: 'chat' | 'form') => void;
  formCompletionPercent: number;
  onReset: () => void;
  isTtsEnabled: boolean;
  setIsTtsEnabled: (enabled: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeMobileTab,
  setActiveMobileTab,
  formCompletionPercent,
  onReset,
  isTtsEnabled,
  setIsTtsEnabled,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#003B8E] flex items-center justify-center text-white shadow-md shadow-[#003B8E]/20">
            <Sun className="w-6 h-6 text-[#F7941D] animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg sm:text-xl tracking-tight text-[#003B8E]">
                SUNPOWER
              </span>
              <span className="font-light text-lg sm:text-xl text-[#F7941D]">
                RENEWABLES
              </span>
            </div>
            <p className="text-xs font-medium text-slate-500 flex items-center space-x-1">
              <span>AI Energy Advisor</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            </p>
          </div>
        </div>

        {/* Center / Right Control Panel */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          
          {/* TTS Audio Voice Switcher */}
          <button
            onClick={() => setIsTtsEnabled(!isTtsEnabled)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              isTtsEnabled
                ? 'bg-[#003B8E]/10 text-[#003B8E] border border-[#003B8E]/30'
                : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
            }`}
            title={isTtsEnabled ? 'Advisor Voice Readout Active' : 'Advisor Voice Muted'}
          >
            {isTtsEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-[#F7941D]" />
                <span className="hidden sm:inline">Voice ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-slate-400" />
                <span className="hidden sm:inline">Voice OFF</span>
              </>
            )}
          </button>

          {/* Verification Pill */}
          <div className="hidden md:flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Official Energy Advisor</span>
          </div>

          {/* Reset Button */}
          <button
            onClick={onReset}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors border border-slate-200"
            title="Start New Advisor Session"
          >
            <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden sm:inline">New Enquiry</span>
          </button>
        </div>
      </div>

      {/* Mobile Tab Switcher */}
      <div className="lg:hidden bg-slate-100 border-t border-slate-200 px-4 py-2 flex items-center justify-center space-x-2">
        <button
          onClick={() => setActiveMobileTab('chat')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center space-x-2 transition-all ${
            activeMobileTab === 'chat'
              ? 'bg-[#003B8E] text-white shadow-xs'
              : 'bg-white text-slate-700 border border-slate-200'
          }`}
        >
          <MessageSquare className="w-4 h-4 text-[#F7941D]" />
          <span>1. AI Advisor Chat</span>
        </button>

        <button
          onClick={() => setActiveMobileTab('form')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center space-x-2 transition-all relative ${
            activeMobileTab === 'form'
              ? 'bg-[#003B8E] text-white shadow-xs'
              : 'bg-white text-slate-700 border border-slate-200'
          }`}
        >
          <FileText className="w-4 h-4 text-[#F7941D]" />
          <span>2. Enquiry Form ({formCompletionPercent}%)</span>
          {formCompletionPercent > 0 && (
            <span className="w-2 h-2 rounded-full bg-[#F7941D] absolute top-1 right-2"></span>
          )}
        </button>
      </div>
    </header>
  );
};
