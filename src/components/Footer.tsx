import React from 'react';
import { Shield, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 relative z-10 bg-slate-950 border-t border-slate-900 text-left font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left: Copyright & Brand */}
        <div className="space-y-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 font-mono text-sm font-bold text-white">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>{PERSONAL_INFO.name}</span>
          </div>
          <p className="text-slate-400 text-xs">
            © 2026 Vadlamani Surya Anish. Built with curiosity, code &amp; security.
          </p>
        </div>

        {/* Center: Domain Tags */}
        <div className="px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 font-mono text-xs text-center">
          <span className="text-emerald-400 font-semibold">Cyber Security</span> • <span className="text-cyan-400 font-semibold font-sans">Development</span> • <span className="text-indigo-400 font-semibold">DevOps</span>
        </div>

        {/* Right: Scroll to Top */}
        <button
          onClick={scrollToTop}
          className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-all"
          title="Scroll back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>

      </div>
    </footer>
  );
};
