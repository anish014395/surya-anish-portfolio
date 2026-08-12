import React, { useState } from 'react';
import { FolderGit2, Shield, Eye, Calendar, Sparkles, Lock, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { PROJECTS_DATA } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';

import { ProjectModal } from './ProjectModal';

interface ProjectsProps {
  onOpenGithubPlaceholder: (title: string, link?: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onOpenGithubPlaceholder }) => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = ['All', 'Web Development', 'Cyber Security', 'Full Stack', 'Cryptography'];

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (selectedFilter === 'All') return true;
    return project.category.toLowerCase().includes(selectedFilter.toLowerCase());
  });

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-400">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Featured <span className="text-emerald-400">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Engineered solutions in real-time messaging, computer vision surveillance, hotel reservation systems, and cryptographic authentication standards.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
                selectedFilter === cat
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const isPKCS = project.id === 'otp-pkcs11-auth';

            return (
              <div
                key={project.id}
                className={`relative rounded-3xl p-6 sm:p-8 text-left transition-all duration-300 flex flex-col justify-between ${
                  isPKCS
                    ? 'bg-gradient-to-b from-slate-900/95 via-slate-950/90 to-emerald-950/20 border-2 border-emerald-500/60 shadow-[0_0_30px_rgba(16,185,129,0.15)] hover:border-emerald-400'
                    : 'glass-card glass-card-hover border border-slate-800'
                }`}
              >
                {/* Featured Security Banner if PKCS */}
                {isPKCS && (
                  <div className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-emerald-500 text-slate-950 font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-lg">
                    <Lock className="w-3 h-3" /> FEATURED SECURITY PROJECT
                  </div>
                )}

                <div>
                  {/* Category & Date Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-emerald-400 font-mono text-xs">
                      {project.category}
                    </span>
                    <span className="text-slate-400 font-mono text-xs flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-500" />
                      {project.date}
                    </span>
                  </div>

                  {/* Project Name */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 flex items-center gap-2 group">
                    <span>{project.title}</span>
                    {isPKCS && <Shield className="w-5 h-5 text-emerald-400" />}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Key Highlights List */}
                  <div className="space-y-1.5 mb-6">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Key Features</div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.highlights.map((h, hIdx) => (
                        <span
                          key={hIdx}
                          className="px-2.5 py-1 rounded-md bg-slate-900/80 border border-slate-800 text-slate-300 text-xs"
                        >
                          • {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Smart Security Camera Future Enhancements Tag Bar */}
                  {project.futureEnhancements && (
                    <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 mb-6 text-left">
                      <div className="text-[11px] font-mono text-emerald-400 flex items-center gap-1 mb-1.5">
                        <Sparkles className="w-3.5 h-3.5" /> Future System Roadmap:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.futureEnhancements.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-mono text-[11px] border border-emerald-500/20"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tech Stack Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded bg-slate-800/60 text-slate-300 font-mono text-xs border border-slate-700/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action Buttons */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <button
                    onClick={() => onOpenGithubPlaceholder(project.title, project.githubUrl)}
                    className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-emerald-500/50 font-mono text-xs flex items-center gap-2 transition-all"
                  >
                    <GithubIcon className="w-4 h-4 text-emerald-400" />
                    <span>GitHub</span>
                  </button>


                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-400 font-mono text-xs flex items-center gap-1.5 transition-all"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
        onOpenGithubPlaceholder={onOpenGithubPlaceholder}
      />
    </section>
  );
};
