import React, { useState, useEffect } from 'react';
import { FaArrowUp, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export const Footer: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (window.pageYOffset > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleQuickScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="relative bg-[#02000a] light:bg-slate-100 border-t border-white/5 light:border-black/5 py-12 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[80px] bg-accent-blue/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 relative z-10">
        
        {/* Logo and info */}
        <div className="text-center md:text-left space-y-2">
          <span className="font-orbitron font-extrabold text-lg tracking-wider text-gradient-purple-blue block">
            Aryan Pal
          </span>
          <span className="text-slate-500 light:text-slate-500 text-xs font-light font-orbitron tracking-wider">
            B.Tech AIML Student | XYZ / Acropolis Institute
          </span>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <a href="#home" onClick={(e) => handleQuickScroll(e, '#home')} className="text-slate-400 light:text-slate-600 hover:text-accent-blue transition-colors font-orbitron">Home</a>
          <a href="#about" onClick={(e) => handleQuickScroll(e, '#about')} className="text-slate-400 light:text-slate-600 hover:text-accent-blue transition-colors font-orbitron">About</a>
          <a href="#skills" onClick={(e) => handleQuickScroll(e, '#skills')} className="text-slate-400 light:text-slate-600 hover:text-accent-blue transition-colors font-orbitron">Skills</a>
          <a href="#projects" onClick={(e) => handleQuickScroll(e, '#projects')} className="text-slate-400 light:text-slate-600 hover:text-accent-blue transition-colors font-orbitron">Projects</a>
          <a href="#contact" onClick={(e) => handleQuickScroll(e, '#contact')} className="text-slate-400 light:text-slate-600 hover:text-accent-blue transition-colors font-orbitron">Contact</a>
        </div>

        {/* Social and copy */}
        <div className="flex flex-col items-center md:items-end space-y-4">
          <div className="flex space-x-4">
            <a href="https://github.com/aryan-pal" target="_blank" rel="noreferrer" className="text-slate-400 light:text-slate-600 hover:text-accent-blue hover:scale-110 transition-all" aria-label="GitHub">
              <FaGithub size={18} />
            </a>
            <a href="https://linkedin.com/in/aryan-pal" target="_blank" rel="noreferrer" className="text-slate-400 light:text-slate-600 hover:text-accent-blue hover:scale-110 transition-all" aria-label="LinkedIn">
              <FaLinkedin size={18} />
            </a>
            <a href="mailto:palaryan7546@gmail.com" className="text-slate-400 light:text-slate-600 hover:text-accent-blue hover:scale-110 transition-all" aria-label="Email">
              <FaEnvelope size={18} />
            </a>
          </div>
          <span className="text-slate-600 light:text-slate-500 text-[10px] font-orbitron tracking-wider">
            &copy; {new Date().getFullYear()} Aryan Pal. All rights reserved.
          </span>
        </div>
      </div>

      {/* Scroll Top Button */}
      {showScrollTop && (
        <button
          onClick={handleScrollToTop}
          className="fixed bottom-6 left-6 z-50 p-3 bg-gradient-to-r from-accent-blue to-accent-purple text-dark-bg rounded-full shadow-lg hover:shadow-[0_0_15px_rgba(0,242,254,0.4)] hover:scale-110 transition-all focus:outline-none"
          aria-label="Back to Top"
        >
          <FaArrowUp size={14} />
        </button>
      )}
    </footer>
  );
};
