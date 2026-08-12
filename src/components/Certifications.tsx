import React, { useState } from 'react';
import { Award, ShieldCheck, Calendar, Key } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import type { Certification } from '../data/portfolioData';

import { CertificateModal } from './CertificateModal';

interface CertificationsProps {
  onOpenPlaceholder: (title: string, link?: string) => void;
}

export const Certifications: React.FC<CertificationsProps> = ({ onOpenPlaceholder }) => {
  const [activeCert, setActiveCert] = useState<Certification | null>(null);

  return (
    <section id="certifications" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-400">
            <Award className="w-3.5 h-3.5" />
            <span>VERIFIED QUALIFICATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional <span className="text-emerald-400">Certifications</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Industry certifications verified by global technology authorities including Red Hat, Oracle, and SAP.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="glass-card glass-card-hover p-6 sm:p-8 rounded-3xl border border-slate-800 text-left flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                {/* Header Icon & Issuer */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 font-mono text-xs">
                    {cert.issuer}
                  </span>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {cert.title}
                  </h3>
                  
                  {cert.credentialId && (
                    <div className="mt-2 text-xs font-mono text-slate-400 flex items-center gap-1">
                      <Key className="w-3.5 h-3.5 text-emerald-400" />
                      <span>ID: </span>
                      <span className="text-slate-200 font-semibold">{cert.credentialId}</span>
                    </div>
                  )}

                  <div className="mt-1 text-xs font-mono text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{cert.date}</span>
                  </div>
                </div>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {cert.skillsCovered.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded bg-slate-900/90 text-slate-300 font-mono text-[11px] border border-slate-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* View Certificate Button */}
              <div className="pt-4 border-t border-slate-800/80">
                <button
                  onClick={() => setActiveCert(cert)}
                  className="w-full py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 font-mono text-xs flex items-center justify-center gap-2 hover:bg-emerald-500/10 hover:border-emerald-500/50 hover:text-emerald-300 transition-all"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>View Certificate</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Modal */}
      <CertificateModal
        certification={activeCert}
        onClose={() => setActiveCert(null)}
        onOpenPlaceholder={onOpenPlaceholder}
      />
    </section>
  );
};
