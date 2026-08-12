import React, { useState, useRef, useEffect } from 'react';
import { X, CornerDownLeft, Shield } from 'lucide-react';
import { TERMINAL_COMMANDS, PERSONAL_INFO } from '../data/portfolioData';


interface CyberTerminalProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleMatrix: () => void;
  onOpenResume: () => void;
}

interface LogEntry {
  type: 'input' | 'output';
  text: string;
}

export const CyberTerminal: React.FC<CyberTerminalProps> = ({
  isOpen,
  onClose,
  onToggleMatrix,
  onOpenResume,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<LogEntry[]>([
    { type: 'output', text: `ANISH_OS Cyber Terminal v2.6 [SRM University AP]` },
    { type: 'output', text: `Type 'help' to see available terminal commands.` }
  ]);

  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, isOpen]);

  if (!isOpen) return null;

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    const newHistory: LogEntry[] = [...history, { type: 'input', text: cmd }];

    if (cmd === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    if (cmd === 'matrix') {
      onToggleMatrix();
      newHistory.push({ type: 'output', text: 'Toggled Matrix rain overlay animation.' });
    } else if (cmd === 'resume') {
      onOpenResume();
      newHistory.push({ type: 'output', text: 'Opening Resume preview & download modal...' });
    } else if (TERMINAL_COMMANDS[cmd]) {
      newHistory.push({ type: 'output', text: TERMINAL_COMMANDS[cmd] });
    } else {
      newHistory.push({
        type: 'output',
        text: `Command not recognized: '${cmd}'. Type 'help' for available commands.`
      });
    }

    setHistory(newHistory);
    setInputVal('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl glass-card rounded-2xl border border-emerald-500/40 shadow-[0_0_40px_rgba(16,185,129,0.2)] flex flex-col h-[550px] overflow-hidden text-left font-mono">
        
        {/* Terminal Titlebar */}
        <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-slate-200">ANISH_SHELL / bash - {PERSONAL_INFO.handle}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
            <button
              onClick={onClose}
              className="p-1 rounded text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Body Screen */}
        <div className="p-4 sm:p-6 flex-1 overflow-y-auto space-y-3 bg-slate-950 text-xs sm:text-sm text-emerald-400">
          {history.map((item, idx) => (
            <div key={idx} className="space-y-1">
              {item.type === 'input' ? (
                <div className="flex items-center gap-2 text-slate-300">
                  <span className="text-emerald-400 font-bold">anish@cyber-sec:~$</span>
                  <span>{item.text}</span>
                </div>
              ) : (
                <pre className="whitespace-pre-wrap font-mono text-slate-300 leading-relaxed pl-2 border-l border-emerald-500/30">
                  {item.text}
                </pre>
              )}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Input Prompt Form */}
        <form onSubmit={handleCommandSubmit} className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
          <span className="text-emerald-400 font-bold text-xs sm:text-sm pl-2">anish@cyber-sec:~$</span>
          <input
            type="text"
            autoFocus
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type 'help', 'whoami', 'skills', 'projects', 'certs'..."
            className="flex-1 bg-transparent border-none outline-none text-emerald-300 font-mono text-xs sm:text-sm placeholder:text-slate-600"
          />
          <button type="submit" className="p-1.5 rounded text-emerald-400 hover:bg-emerald-500/10">
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
