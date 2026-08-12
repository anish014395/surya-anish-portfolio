import React from 'react';
import { User, Code2, ShieldCheck, Cpu, Database, Server, Box, KeyRound } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const focusAreas = [
    { name: 'Web Development', icon: Code2, color: 'text-emerald-400', desc: 'Responsive UIs & Client-Server apps' },
    { name: 'Full Stack Systems', icon: Server, color: 'text-cyan-400', desc: 'REST APIs, CRUD & Database management' },
    { name: 'Python & OpenCV', icon: Cpu, color: 'text-indigo-400', desc: 'Computer vision & motion detection' },
    { name: 'Cryptography', icon: KeyRound, color: 'text-emerald-400', desc: 'PKCS#11 standard & secure OTP auth' },
    { name: 'Databases & SQL', icon: Database, color: 'text-yellow-400', desc: 'Relational schemas & query processing' },
    { name: 'DevOps & Containers', icon: Box, color: 'text-cyan-400', desc: 'Red Hat Containerization & deployment' },
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-400">
            <User className="w-3.5 h-3.5" />
            <span>WHO I AM</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About <span className="text-emerald-400">Me</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Computer Science &amp; Cyber Security Engineer bridging application development with security engineering.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Professional Summary */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-slate-800 text-left space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span>Cyber Security &amp; Full Stack Foundations</span>
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {PERSONAL_INFO.bio}
              </p>
              <p className="text-slate-400 leading-relaxed text-sm">
                Pursuing my B.Tech at <strong>SRM University AP</strong> (graduating in 2027), my technical focus combines building scalable full-stack web applications with implementing cryptographic protocols, computer vision surveillance, and containerized DevOps practices.
              </p>
            </div>

            {/* Core Competencies Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {focusAreas.map((area) => {
                const IconComponent = area.icon;
                return (
                  <div
                    key={area.name}
                    className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-emerald-500/40 text-left transition-all"
                  >
                    <IconComponent className={`w-5 h-5 ${area.color} mb-2`} />
                    <h4 className="text-xs font-semibold text-slate-200">{area.name}</h4>
                    <p className="text-[11px] text-slate-400 mt-1 leading-tight">{area.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: 4 Stat Cards */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {PERSONAL_INFO.stats.map((stat, idx) => (
              <div
                key={idx}
                className="glass-card p-6 rounded-2xl border border-slate-800/80 hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)] text-left transition-all flex flex-col justify-between"
              >
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                  {stat.value}
                </div>
                <div className="mt-4">
                  <div className="text-xs sm:text-sm font-semibold text-slate-200">{stat.label}</div>
                  <div className="text-[11px] font-mono text-slate-400 mt-0.5">{stat.subtext}</div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
