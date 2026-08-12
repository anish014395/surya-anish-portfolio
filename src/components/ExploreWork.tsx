import React from 'react';
import { Code2, ExternalLink, Sparkles, Terminal, Activity, GitBranch } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { PERSONAL_INFO } from '../data/portfolioData';


interface ExploreWorkProps {
  onOpenPlaceholder: (title: string, link?: string) => void;
}

export const ExploreWork: React.FC<ExploreWorkProps> = ({ onOpenPlaceholder }) => {
  return (
    <section id="explore" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-400">
            <Activity className="w-3.5 h-3.5" />
            <span>DEVELOPER ACTIVITY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Explore <span className="text-emerald-400">My Work</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Deep dive into repository codebases, active commits, algorithm practice, and problem-solving metrics.
          </p>
        </div>

        {/* 2 Big Interactive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* GitHub Card */}
          <div className="glass-card glass-card-hover p-8 rounded-3xl border border-slate-800 text-left flex flex-col justify-between space-y-6 group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  <GithubIcon className="w-7 h-7" />
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs">
                  REPOSITORIES
                </span>
              </div>


              <div>
                <h3 className="text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                  GitHub Profile
                </h3>
                <p className="text-slate-300 text-sm mt-2 leading-relaxed">
                  Explore my repositories and development projects. Includes source code for Aero-Chat, OpenCV surveillance systems, hotel reservation platforms, and PKCS#11 implementations.
                </p>
              </div>

              {/* Simulated Git Stats */}
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 font-mono text-xs space-y-2 text-slate-400">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><GitBranch className="w-3.5 h-3.5 text-emerald-400" /> Active Repositories</span>
                  <span className="text-white font-bold">4+ Public</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-cyan-400" /> Primary Stack</span>
                  <span className="text-emerald-400">Python, TypeScript, SQL, C</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onOpenPlaceholder('GitHub Profile', PERSONAL_INFO.socials.github)}
              className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs font-mono flex items-center justify-center gap-2 hover:bg-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all"
            >
              <span>Visit GitHub Profile</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          {/* LeetCode Card */}
          <div className="glass-card glass-card-hover p-8 rounded-3xl border border-slate-800 text-left flex flex-col justify-between space-y-6 group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-yellow-500/30 flex items-center justify-center text-yellow-400 group-hover:scale-110 transition-transform">
                  <Code2 className="w-7 h-7" />
                </div>
                <span className="px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 font-mono text-xs">
                  PROBLEM SOLVING
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white group-hover:text-yellow-300 transition-colors">
                  LeetCode Profile
                </h3>
                <p className="text-slate-300 text-sm mt-2 leading-relaxed">
                  See my coding practice and problem-solving journey. Focused on algorithmic efficiency, data structures, recursion, dynamic programming, and string manipulation.
                </p>
              </div>

              {/* Problem Solving Focus */}
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 font-mono text-xs space-y-2 text-slate-400">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-yellow-400" /> Focus Topics</span>
                  <span className="text-white font-bold">DSA, Arrays, Hash Tables</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-emerald-400" /> Primary Language</span>
                  <span className="text-yellow-400">Python &amp; C</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onOpenPlaceholder('LeetCode Profile', PERSONAL_INFO.socials.leetcode)}
              className="w-full py-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 hover:text-white hover:border-yellow-500/50 font-bold text-xs font-mono flex items-center justify-center gap-2 transition-all"
            >
              <span>Visit LeetCode Profile</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
