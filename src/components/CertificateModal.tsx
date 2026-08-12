import React from 'react';
import { X, Award, ShieldCheck, CheckCircle2, ExternalLink } from 'lucide-react';
import type { Certification } from '../data/portfolioData';


interface CertificateModalProps {
  certification: Certification | null;
  onClose: () => void;
  onOpenPlaceholder: (title: string, link?: string) => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  certification,
  onClose,
  onOpenPlaceholder,
}) => {
  if (!certification) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl glass-card rounded-2xl border border-slate-700 p-6 sm:p-8 shadow-2xl text-left">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Certificate Display Badge Frame */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800 text-center space-y-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 mx-auto flex items-center justify-center text-emerald-400">
            <Award className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <div className="text-xs font-mono text-emerald-400 uppercase tracking-widest">CERTIFICATE OF ACHIEVEMENT</div>
            <h3 className="text-2xl font-extrabold text-white">{certification.title}</h3>
            <p className="text-sm font-semibold text-slate-300">Issued by {certification.issuer}</p>
          </div>

          {certification.credentialId && (
            <div className="inline-block px-3 py-1 rounded bg-slate-800 text-emerald-300 font-mono text-xs border border-slate-700">
              Credential ID: <strong className="text-white">{certification.credentialId}</strong>
            </div>
          )}

          <div className="text-xs font-mono text-slate-400">
            Validity: {certification.date}
          </div>
        </div>

        {/* Skills Verified */}
        <div className="mt-6 space-y-2">
          <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Verified Competencies
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {certification.skillsCovered.map((skill, idx) => (
              <div key={idx} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Actions */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={() => onOpenPlaceholder(`${certification.title} Certificate`, certification.certificateUrl)}
            className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-xs flex items-center gap-2 hover:bg-emerald-400 transition-all"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Verify Credential URL</span>
          </button>

          <button
            onClick={onClose}
            className="text-xs font-mono text-slate-400 hover:text-slate-200"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
