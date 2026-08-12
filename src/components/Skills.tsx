import React from 'react';
import { Cpu, Code2, Database, Globe, Workflow, Box, ShieldCheck, Lock, KeyRound, Terminal, Check } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return Code2;
      case 'Cpu': return Cpu;
      case 'Database': return Database;
      case 'Globe': return Globe;
      case 'Workflow': return Workflow;
      case 'Box': return Box;
      case 'ShieldCheck': return ShieldCheck;
      case 'Lock': return Lock;
      case 'KeyRound': return KeyRound;
      default: return Terminal;
    }
  };

  return (
    <section id="skills" className="py-24 relative z-10 bg-slate-950/50 border-y border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400">
            <Cpu className="w-3.5 h-3.5" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills &amp; <span className="text-cyan-400">Domains</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Categorized technical stack spanning programming languages, web development frameworks, containerized DevOps, and core security engineering.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.category}
              className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 text-left hover:border-cyan-500/40 transition-all space-y-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white tracking-wide">{cat.category}</h3>
                  <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-[11px]">
                    {cat.skills.length} Skills
                  </span>
                </div>
                <p className="text-slate-400 text-xs mt-1">{cat.description}</p>
              </div>

              {/* Skill Cards Grid */}
              <div className="grid grid-cols-1 gap-3">
                {cat.skills.map((skill) => {
                  const IconComp = getIcon(skill.iconName);
                  return (
                    <div
                      key={skill.name}
                      className="p-4 rounded-xl bg-slate-900/80 border border-slate-800/90 hover:border-emerald-500/40 hover:bg-slate-900 hover:shadow-[0_0_15px_rgba(16,185,129,0.1)] transition-all flex items-start justify-between gap-3 group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-slate-800 text-emerald-400 group-hover:bg-emerald-500/10 group-hover:text-emerald-300 transition-colors">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
                            {skill.name}
                          </h4>
                          <p className="text-xs text-slate-400 mt-0.5">{skill.tag}</p>
                        </div>
                      </div>

                      <div className="shrink-0 pt-1">
                        <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-emerald-400">
                          <Check className="w-3 h-3" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
