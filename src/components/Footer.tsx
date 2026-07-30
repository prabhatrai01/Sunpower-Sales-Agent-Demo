import React from 'react';
import { Sun, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-3 px-4 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
        <div className="flex items-center space-x-2">
          <Sun className="w-4 h-4 text-[#F7941D]" />
          <span className="font-semibold text-slate-700">Sunpower Renewables</span>
          <span>© {new Date().getFullYear()} Official AI Energy Advisor</span>
        </div>

        <div className="flex items-center space-x-1.5 px-3 py-1 bg-slate-100 rounded-full border border-slate-200 text-[11px] font-medium text-slate-700">
          <Sparkles className="w-3.5 h-3.5 text-[#003B8E]" />
          <span>Powered by Gemini AI</span>
        </div>
      </div>
    </footer>
  );
};
