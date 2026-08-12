import React from 'react';
import { Languages as LanguagesIcon, Globe2 } from 'lucide-react';
import { LANGUAGES } from '../data/portfolioData';


export const Languages: React.FC = () => {
  return (
    <section className="py-16 relative z-10 bg-slate-950/40 border-y border-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-2 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400">
            <LanguagesIcon className="w-3.5 h-3.5" />
            <span>COMMUNICATION</span>
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight">
            Language <span className="text-cyan-400">Proficiency</span>
          </h3>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {LANGUAGES.map((lang) => (
            <div
              key={lang.name}
              className="glass-card p-6 rounded-2xl border border-slate-800 text-left hover:border-cyan-500/40 transition-all space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-slate-900 text-cyan-400 border border-slate-800">
                    <Globe2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">{lang.name}</h4>
                    <span className="text-xs font-mono text-slate-400">{lang.proficiency}</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-cyan-400">{lang.levelPercentage}%</span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden border border-slate-800">
                <div
                  className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${lang.levelPercentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
