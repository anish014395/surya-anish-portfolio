import React from 'react';
import { X, Download, FileText, Shield, GraduationCap, Award, Briefcase } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO, EDUCATION_DATA, PROJECTS_DATA, CERTIFICATIONS } from '../data/portfolioData';


interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    try {
      confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
    } catch (e) {}

    // Trigger synthetic text file download of clean resume summary
    const resumeText = `===========================================================
VADLAMANI SURYA ANISH
Computer Science & Engineering – Cyber Security Student
SRM University AP | Graduating 2027 | CGPA: 7.12/10
Email: ${PERSONAL_INFO.email}
Phone: ${PERSONAL_INFO.phone || '8790529705'}
===========================================================

PROFESSIONAL SUMMARY:
Computer Science and Engineering student specializing in Cyber Security at SRM University AP with hands-on experience building projects involving web development, full-stack systems, Python/OpenCV computer vision, cryptography (PKCS#11), authentication, databases, and containerized DevOps.

EDUCATION:
• SRM University AP — B.Tech CSE (Cyber Security), 2027, CGPA: 7.12/10
• K.V.S.R.T. Junior College — Class XII (MPC), 2023, Percentage: 88%
• Dr KKR Gowtham School — Class X, 2021, Percentage: 100%

MAJOR PROJECTS:
1. Aero-Chat (Feb 2026 - Apr 2026): Real-time chat application with auth and secure client-server architecture.
2. Smart Security Camera Using Motion Detection (Feb 2025 - Apr 2025): Python surveillance system using OpenCV & NumPy.
3. Hotel Room Booking System (Feb 2026 - Present): Full-stack hotel reservation platform with admin dashboard.
4. OTP Authentication Using PKCS#11 (Feb 2026 - Apr 2026): Multi-factor OTP authentication adhering to PKCS#11 standard.

CERTIFICATIONS:
• Oracle Java SE 17 (Feb 2026)
• Red Hat Certified Specialist in Containers (May 2026 - May 2029, Credential: 260-060-389)
• SAP Generative AI Developer (Apr 2026 - Apr 2027)

SKILLS:
Python, C, SQL, Full Stack Development, DevOps, Containers, Cyber Security, Cryptography, OTP Authentication.
===========================================================`;

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Vadlamani_Surya_Anish_Resume.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl glass-card rounded-2xl border border-slate-700 p-6 sm:p-8 max-h-[88vh] overflow-y-auto shadow-2xl text-left font-sans">
        
        {/* Header Action Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-bold text-white">Curriculum Vitae Preview</h3>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleDownload}
              className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs font-mono flex items-center gap-2 hover:bg-emerald-400 transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]"
            >
              <Download className="w-4 h-4" />
              <span>Download File</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Preview Paper Document */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-950 border border-slate-800/90 space-y-6 text-slate-300 text-xs sm:text-sm">
          
          {/* Header */}
          <div className="border-b border-slate-800 pb-4 text-center sm:text-left flex flex-col sm:flex-row justify-between items-start gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-white">{PERSONAL_INFO.name}</h2>
              <p className="text-emerald-400 font-mono text-xs mt-1">{PERSONAL_INFO.role}</p>
              <p className="text-slate-400 text-xs mt-0.5">{PERSONAL_INFO.university} • Graduating {PERSONAL_INFO.graduationYear}</p>
            </div>
            <div className="text-xs font-mono text-slate-400 space-y-0.5 sm:text-right">
              <div>Email: <span className="text-slate-200">{PERSONAL_INFO.email}</span></div>
              <div>CGPA: <span className="text-emerald-400 font-bold">{PERSONAL_INFO.cgpa}</span></div>
            </div>
          </div>

          {/* About Summary */}
          <div>
            <h4 className="font-mono text-xs text-emerald-400 uppercase font-bold tracking-wider mb-2 flex items-center gap-1.5">
              <Shield className="w-4 h-4" /> Executive Summary
            </h4>
            <p className="text-slate-300 leading-relaxed">
              {PERSONAL_INFO.bio}
            </p>
          </div>

          {/* Education */}
          <div>
            <h4 className="font-mono text-xs text-cyan-400 uppercase font-bold tracking-wider mb-3 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4" /> Education
            </h4>
            <div className="space-y-3">
              {EDUCATION_DATA.map((edu) => (
                <div key={edu.id} className="flex justify-between items-start border-l-2 border-slate-800 pl-3">
                  <div>
                    <div className="font-bold text-white">{edu.institution}</div>
                    <div className="text-xs text-slate-400">{edu.degree}</div>
                  </div>
                  <div className="text-right font-mono text-xs">
                    <div className="text-cyan-400 font-bold">{edu.gradeLabel}: {edu.grade}</div>
                    <div className="text-slate-500">{edu.year}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h4 className="font-mono text-xs text-emerald-400 uppercase font-bold tracking-wider mb-3 flex items-center gap-1.5">
              <Briefcase className="w-4 h-4" /> Technical Projects
            </h4>
            <div className="space-y-3">
              {PROJECTS_DATA.map((proj) => (
                <div key={proj.id} className="space-y-1">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="font-bold text-white">{proj.title}</span>
                    <span className="text-slate-500">{proj.date}</span>
                  </div>
                  <p className="text-slate-400 text-xs">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h4 className="font-mono text-xs text-yellow-400 uppercase font-bold tracking-wider mb-3 flex items-center gap-1.5">
              <Award className="w-4 h-4" /> Professional Certifications
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.id} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs">
                  <div className="font-bold text-white">{cert.title}</div>
                  <div className="text-slate-400 text-[11px]">{cert.issuer} • {cert.date}</div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
