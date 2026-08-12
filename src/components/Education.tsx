import React from 'react';
import { GraduationCap, BookOpen, Award, Calendar, CheckCircle2 } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';

export const Education: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return GraduationCap;
      case 'BookOpen':
        return BookOpen;
      case 'Award':
        return Award;
      default:
        return GraduationCap;
    }
  };

  return (
    <section id="education" className="py-24 relative z-10 bg-slate-950/40 border-y border-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC MILESTONES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education <span className="text-cyan-400">Timeline</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-sm">
            Academic progression in Computer Science, Cyber Security &amp; Science fundamentals.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-32 space-y-12">
          {EDUCATION_DATA.map((item) => {
            const IconComp = getIcon(item.iconName);

            return (
              <div key={item.id} className="relative group pl-8 sm:pl-10 text-left">
                
                {/* Timeline Node Icon Pin */}
                <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-slate-900 border-2 border-cyan-500/60 flex items-center justify-center text-cyan-400 group-hover:border-emerald-400 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all">
                  <IconComp className="w-4 h-4" />
                </div>

                {/* Left Date Label (visible on desktop) */}
                <div className="hidden sm:block absolute -left-36 top-2 w-28 text-right font-mono text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-cyan-400" />
                    {item.year}
                  </span>
                </div>

                {/* Main Card */}
                <div className="glass-card p-6 rounded-2xl border border-slate-800/80 group-hover:border-cyan-500/40 group-hover:shadow-[0_4px_20px_rgba(6,182,212,0.1)] transition-all">
                  
                  {/* Mobile Year Tag */}
                  <div className="sm:hidden inline-flex items-center gap-1 text-xs font-mono text-cyan-400 mb-2">
                    <Calendar className="w-3 h-3" />
                    {item.year}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/60 pb-3">
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {item.institution}
                      </h3>
                      <p className="text-sm text-slate-300 font-medium mt-0.5">{item.degree}</p>
                    </div>

                    {/* Grade Badge */}
                    <div className="self-start sm:self-center px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs flex items-center gap-1.5">
                      <span>{item.gradeLabel}:</span>
                      <strong className="text-white font-bold">{item.grade}</strong>
                    </div>
                  </div>

                  {/* Bullet points if available */}
                  {item.details && (
                    <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-slate-400">
                      {item.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
