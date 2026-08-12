import React, { useState, useEffect } from 'react';
import { CyberBackground } from './components/CyberBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Certifications } from './components/Certifications';
import { Languages } from './components/Languages';
import { ExploreWork } from './components/ExploreWork';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CyberTerminal } from './components/CyberTerminal';
import { ResumeModal } from './components/ResumeModal';
import { PlaceholderModal } from './components/PlaceholderModal';

export const App: React.FC = () => {
  const [matrixMode, setMatrixMode] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [placeholderModal, setPlaceholderModal] = useState<{
    isOpen: boolean;
    title: string;
    linkUrl?: string;
  }>({
    isOpen: false,
    title: '',
  });

  // Dynamic Metadata & Title set
  useEffect(() => {
    document.title = "Vadlamani Surya Anish | Cyber Security Student & Developer";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Portfolio of Vadlamani Surya Anish — Computer Science and Engineering student specializing in Cyber Security, software development, cryptography and DevOps.'
      );
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content =
        'Portfolio of Vadlamani Surya Anish — Computer Science and Engineering student specializing in Cyber Security, software development, cryptography and DevOps.';
      document.head.appendChild(meta);
    }
  }, []);

  const handleOpenPlaceholder = (title: string, linkUrl?: string) => {
    setPlaceholderModal({
      isOpen: true,
      title,
      linkUrl,
    });
  };

  return (
    <div className="relative min-h-screen bg-[#05070a] text-slate-300 font-sans selection:bg-emerald-500/30 selection:text-white">
      {/* Dynamic Cyber Particle / Matrix Background */}
      <CyberBackground matrixMode={matrixMode} />

      {/* Sticky Navigation Bar */}
      <Navbar
        onOpenTerminal={() => setTerminalOpen(true)}
        matrixMode={matrixMode}
        onToggleMatrix={() => setMatrixMode(!matrixMode)}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero
          onOpenResume={() => setResumeOpen(true)}
        />

        <About />
        <Education />
        <Projects onOpenGithubPlaceholder={handleOpenPlaceholder} />
        <Skills />
        <Certifications onOpenPlaceholder={handleOpenPlaceholder} />
        <Languages />
        <ExploreWork onOpenPlaceholder={handleOpenPlaceholder} />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modals */}
      <CyberTerminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onToggleMatrix={() => setMatrixMode(!matrixMode)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      <PlaceholderModal
        isOpen={placeholderModal.isOpen}
        title={placeholderModal.title}
        linkUrl={placeholderModal.linkUrl}
        onClose={() => setPlaceholderModal({ ...placeholderModal, isOpen: false })}
      />
    </div>
  );
};

export default App;
