import React from 'react';
import { X, Copy, Check, Info } from 'lucide-react';


interface PlaceholderModalProps {
  isOpen: boolean;
  title: string;
  linkUrl?: string;
  onClose: () => void;
}

export const PlaceholderModal: React.FC<PlaceholderModalProps> = ({
  isOpen,
  title,
  linkUrl,
  onClose,
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen) return null;

  const codeSnippet = `// Update in src/data/portfolioData.ts:\n${title.toLowerCase().replace(/[^a-z0-9]/g, '_')}: "${linkUrl || 'YOUR_ACTUAL_URL_HERE'}"`;

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg glass-card rounded-2xl border border-slate-700 p-6 shadow-2xl text-left font-sans space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-cyan-400">
            <Info className="w-5 h-5" />
            <h3 className="text-base font-bold text-white">External Link Configurator</h3>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-3">
          <div className="text-sm font-semibold text-white">
            {title} Placeholder
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            This action button is currently configured as an interactive placeholder for <strong>{title}</strong>.
            You can easily attach your live external profile or repository URL by updating <code className="text-emerald-400 bg-slate-900 px-1 py-0.5 rounded font-mono">src/data/portfolioData.ts</code>.
          </p>

          {/* Config Code Box */}
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono relative">
            <pre className="text-emerald-400 whitespace-pre-wrap">{codeSnippet}</pre>
            <button
              onClick={handleCopy}
              className="absolute top-2.5 right-2.5 p-1.5 rounded bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-[11px] flex items-center gap-1"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy snippet'}</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs font-mono hover:bg-emerald-400 transition-all"
          >
            Understood
          </button>
        </div>

      </div>
    </div>
  );
};
