import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CanvasBackground } from './components/CanvasBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [loadPercentage, setLoadPercentage] = useState(0);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [trailPos, setTrailPos] = useState({ x: -100, y: -100 });

  // mouse tracker
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // trail lerping
  useEffect(() => {
    let animationFrame: number;
    const updateTrail = () => {
      setTrailPos((prev) => {
        const dx = mousePos.x - prev.x;
        const dy = mousePos.y - prev.y;
        return {
          x: prev.x + dx * 0.16,
          y: prev.y + dy * 0.16
        };
      });
      animationFrame = requestAnimationFrame(updateTrail);
    };
    updateTrail();
    return () => cancelAnimationFrame(animationFrame);
  }, [mousePos]);

  // Dark/Light configuration loading
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }

    const interval = setInterval(() => {
      setLoadPercentage((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 6;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`relative min-h-screen selection:bg-accent-blue/30 selection:text-white transition-colors duration-300 ${darkMode ? 'bg-[#030014] text-[#f8fafc]' : 'bg-[#f8fafc] text-[#0f172a]'}`}>
      
      {/* Custom Lag Cursor Elements */}
      <div 
        className="hidden md:block fixed pointer-events-none z-50 w-8 h-8 rounded-full border border-accent-blue/40 -translate-x-1/2 -translate-y-1/2 transition-all duration-75 mix-blend-screen"
        style={{ left: `${trailPos.x}px`, top: `${trailPos.y}px`, boxShadow: '0 0 10px rgba(0, 242, 254, 0.15)' }}
      />
      <div 
        className="hidden md:block fixed pointer-events-none z-50 w-2 h-2 rounded-full bg-accent-purple -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
      />

      {/* Preloader Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 bg-[#030014] flex flex-col items-center justify-center space-y-6"
          >
            <div className="space-y-3 text-center">
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="font-orbitron text-2xl font-black text-gradient-purple-blue tracking-[0.25em] uppercase"
              >
                Aryan Pal
              </motion.h1>
              <div className="text-[9px] font-orbitron tracking-widest text-slate-500 uppercase">
                Initializing cognitive core layers...
              </div>
            </div>
            
            <div className="w-64 h-[2px] bg-slate-900 rounded-full overflow-hidden border border-white/5 relative">
              <motion.div 
                className="h-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-neon rounded-full"
                style={{ width: `${Math.min(loadPercentage, 100)}%` }}
              />
            </div>
            <span className="font-orbitron font-semibold text-[10px] text-accent-blue tracking-wide">
              SYSTEM ONLINE: {Math.min(loadPercentage, 100)}%
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* App main */}
      {!isLoading && (
        <>
          {/* Particles and connections network */}
          <CanvasBackground darkMode={darkMode} />

          {/* Navigation panel */}
          <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />

          {/* Sections flow */}
          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Certifications />
            <Achievements />
            <Education />
            <Contact />
          </main>

          {/* Footer controls */}
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
