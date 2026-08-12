import React from 'react';
import { X, ExternalLink, Shield, CheckCircle, Sparkles, Layers, Cpu } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import type { Project } from '../data/portfolioData';


interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenGithubPlaceholder: (title: string, link?: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onOpenGithubPlaceholder }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl glass-card rounded-2xl border border-slate-700 p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl text-left">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Badge & Category */}
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs">
            {project.category}
          </span>
          <span className="text-slate-400 font-mono text-xs">{project.date}</span>
        </div>

        {/* Modal Title */}
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
          {project.title}
          {project.featuredSecurity && (
            <Shield className="w-6 h-6 text-emerald-400 shrink-0" />
          )}
        </h3>

        {/* Full Project Description */}
        <div className="mt-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 text-sm leading-relaxed">
          {project.description}
        </div>

        {/* Key Technical Highlights */}
        <div className="mt-6 space-y-3">
          <h4 className="text-sm font-mono text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" /> Key Technical Highlights
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {project.highlights.map((item, idx) => (
              <div key={idx} className="p-2.5 rounded-lg bg-slate-900/50 border border-slate-800/80 flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Chips */}
        <div className="mt-6 space-y-2">
          <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" /> Architecture &amp; Tech Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-md bg-slate-800/90 text-slate-200 font-mono text-xs border border-slate-700/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Future Enhancements if present */}
        {project.futureEnhancements && (
          <div className="mt-6 p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
            <h4 className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Future System Roadmap
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.futureEnhancements.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-mono text-xs border border-emerald-500/20"
                >
                  • {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-800 pt-5">
          <button
            onClick={() => onOpenGithubPlaceholder(project.title, project.githubUrl)}
            className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 hover:text-white hover:border-emerald-500 font-mono text-xs flex items-center gap-2 transition-all"
          >
            <GithubIcon className="w-4 h-4 text-emerald-400" />
            <span>Repository Link</span>
          </button>


          {project.demoUrl && (
            <button
              onClick={() => onOpenGithubPlaceholder(`${project.title} Demo`, project.demoUrl)}
              className="px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-xs flex items-center gap-2 hover:bg-emerald-400 transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Demonstration</span>
            </button>
          )}

          <button
            onClick={onClose}
            className="ml-auto text-xs font-mono text-slate-400 hover:text-slate-200"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  );
};
