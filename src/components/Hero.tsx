import React, { useState, useEffect } from 'react';
import { Shield, ArrowRight, Download, Terminal, Lock, Key, Cpu, ShieldCheck } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for roles
  useEffect(() => {
    const fullText = PERSONAL_INFO.typingRoles[currentRoleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(fullText.substring(0, displayedText.length + 1));
        if (displayedText === fullText) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayedText(fullText.substring(0, displayedText.length - 1));
        if (displayedText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.typingRoles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentRoleIndex]);

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Security Label Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/40 text-emerald-400 text-xs font-mono tracking-wider shadow-[0_0_15px_rgba(16,185,129,0.15)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{PERSONAL_INFO.label}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-none">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">Surya Anish</span>.
              </h1>
              
              {/* Typewriter Role Line */}
              <div className="h-8 flex items-center font-mono text-lg sm:text-xl text-emerald-400">
                <span className="text-slate-500 mr-2">&gt;</span>
                <span>{displayedText}</span>
                <span className="w-2 h-5 bg-emerald-400 inline-block ml-1 animate-pulse" />
              </div>
            </div>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {PERSONAL_INFO.heroSubheading}
            </p>

            {/* Micro Highlights Badges */}
            <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs text-slate-400">
              <span className="px-2.5 py-1 rounded bg-slate-900/70 border border-slate-800 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> SRM AP '27
              </span>
              <span className="px-2.5 py-1 rounded bg-slate-900/70 border border-slate-800 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-cyan-400" /> CGPA: {PERSONAL_INFO.cgpa}
              </span>
              <span className="px-2.5 py-1 rounded bg-slate-900/70 border border-slate-800 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-emerald-400" /> PKCS#11 &amp; OpenCV
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm flex items-center gap-2 hover:bg-emerald-400 hover:shadow-[0_0_25px_rgba(16,185,129,0.4)] transition-all transform hover:-translate-y-0.5"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="px-6 py-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 font-semibold text-sm flex items-center gap-2 hover:border-emerald-500/60 hover:text-emerald-300 hover:bg-slate-800 transition-all transform hover:-translate-y-0.5"
              >
                <span>Let's Connect</span>
              </a>

              <button
                onClick={onOpenResume}
                className="px-5 py-3 rounded-xl bg-slate-900/80 border border-emerald-500/30 text-emerald-400 font-mono text-xs flex items-center gap-2 hover:bg-emerald-500/10 hover:border-emerald-400 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          {/* Right Column: Abstract Cybersecurity Visualizer */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md aspect-square">
              {/* Outer Cyber Glow Ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-500/20 via-cyan-500/10 to-indigo-500/20 blur-2xl animate-pulse" />
              
              {/* Central Glass Terminal Shield Visualizer Card */}
              <div className="relative w-full h-full rounded-3xl glass-card p-6 border border-slate-800 flex flex-col justify-between overflow-hidden shadow-2xl">
                
                {/* Visualizer Header */}
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 font-mono text-xs text-slate-400">ANISH_SEC_SHIELD_v2.6</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px]">ACTIVE</span>
                </div>

                {/* Central Interactive Security Shield Graphic */}
                <div className="relative my-6 flex items-center justify-center">
                  {/* Radar rotating sweep background */}
                  <div className="w-56 h-56 rounded-full border border-emerald-500/20 flex items-center justify-center relative">
                    <div className="absolute inset-0 rounded-full border border-cyan-500/10 scale-75" />
                    <div className="absolute inset-0 rounded-full border border-emerald-500/10 scale-50" />
                    <div className="absolute inset-0 rounded-full border-t-2 border-emerald-400/60 animate-radar" />
                    
                    {/* Glowing Cyber Shield */}
                    <div className="relative z-10 w-28 h-28 rounded-2xl bg-slate-900/90 border border-emerald-500/50 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                      <Shield className="w-14 h-14 text-emerald-400 animate-pulse" />
                      <Lock className="w-5 h-5 text-cyan-300 absolute" />
                    </div>
                  </div>
                </div>

                {/* Live Security Metrics Snippet */}
                <div className="bg-slate-950/80 rounded-xl p-3 border border-slate-800 font-mono text-xs space-y-1.5 text-left">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Key className="w-3.5 h-3.5 text-emerald-400" /> PKCS#11 Crypto Core
                    </span>
                    <span className="text-emerald-400">VERIFIED</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-cyan-400" /> OpenCV Surveillance
                    </span>
                    <span className="text-cyan-400">MONITORING</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full w-4/5 animate-pulse" />
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
