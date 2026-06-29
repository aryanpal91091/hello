import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaArrowRight, FaDownload, FaEnvelope } from 'react-icons/fa';
import profileImg from '../assets/profile.jpg';

export const Hero: React.FC = () => {
  const titles = [
    'AI & Machine Learning Enthusiast',
    'Full Stack Developer',
    'Future Software Engineer'
  ];

  const [currentText, setCurrentText] = useState('');
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const fullTitle = titles[titleIndex];
      if (!isDeleting) {
        setCurrentText(fullTitle.substring(0, currentText.length + 1));
        if (currentText === fullTitle) {
          setTypingSpeed(1800); // pause at end of typing
          setIsDeleting(true);
        } else {
          setTypingSpeed(80);
        }
      } else {
        setCurrentText(fullTitle.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
          setTypingSpeed(400); // pause before typing next word
        } else {
          setTypingSpeed(45);
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex]);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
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
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-grid-cyber">
      {/* Glow filters */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-accent-blue/10 dark:bg-accent-blue/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-accent-neon/10 dark:bg-accent-neon/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Texts */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="px-4 py-1.5 rounded-full text-xs font-orbitron font-semibold tracking-widest text-accent-blue bg-accent-blue/10 border border-accent-blue/20 inline-block mb-4">
              WELCOME TO MY PORTFOLIO
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-orbitron tracking-tight leading-tight">
              Hi, I'm <span className="text-gradient-purple-blue">Aryan Pal</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="h-12 flex items-center justify-center lg:justify-start"
          >
            <h2 className="text-lg sm:text-xl md:text-2xl font-medium text-slate-300 light:text-slate-700">
              I am a <span className="text-accent-blue font-bold border-r-2 border-accent-blue animate-pulse pr-1">{currentText}</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-400 light:text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light"
          >
            "Building intelligent solutions with AI, clean code, and innovative thinking."
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, '#projects')}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-accent-blue to-accent-purple text-dark-bg font-orbitron font-bold rounded-lg shadow-lg hover:shadow-[0_0_20px_rgba(0,242,254,0.4)] transition-all hover:scale-105 flex items-center justify-center space-x-2"
            >
              <span>View Projects</span>
              <FaArrowRight size={14} />
            </a>

            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="w-full sm:w-auto px-8 py-3.5 glassmorphism font-orbitron text-slate-200 light:text-slate-800 hover:text-accent-blue border border-white/10 hover:border-accent-blue/30 rounded-lg transition-all hover:scale-105 flex items-center justify-center"
            >
              Contact Me
            </a>

            <a
              href="/aryan_pal_resume.pdf"
              download="Aryan_Pal_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-slate-900/50 light:bg-slate-200/50 border border-slate-700/50 text-slate-300 light:text-slate-700 rounded-lg hover:text-white light:hover:text-black hover:border-slate-500 transition-all flex items-center justify-center space-x-2"
            >
              <FaDownload size={14} />
              <span>Resume</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center lg:justify-start space-x-6 pt-6"
          >
            <a 
              href="https://github.com/aryan-pal" 
              target="_blank" 
              rel="noreferrer" 
              className="text-slate-400 light:text-slate-600 hover:text-accent-blue hover:scale-110 transition-all"
              aria-label="GitHub Profile"
            >
              <FaGithub size={24} />
            </a>
            <a 
              href="https://linkedin.com/in/aryan-pal" 
              target="_blank" 
              rel="noreferrer" 
              className="text-slate-400 light:text-slate-600 hover:text-accent-blue hover:scale-110 transition-all"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin size={24} />
            </a>
            <a 
              href="mailto:palaryan7546@gmail.com" 
              className="text-slate-400 light:text-slate-600 hover:text-accent-blue hover:scale-110 transition-all"
              aria-label="Email Aryan"
            >
              <FaEnvelope size={24} />
            </a>
          </motion.div>
        </div>

        {/* Profile Image with float & glowing border */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, type: 'spring' }}
            className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] group"
          >
            {/* Pulsing glow background */}
            <div className="absolute inset-0 bg-gradient-to-r from-accent-blue via-accent-purple to-accent-neon rounded-full opacity-35 blur-2xl group-hover:opacity-55 transition-opacity duration-500 animate-pulse-slow" />
            
            {/* Round border layout */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute inset-1.5 rounded-full overflow-hidden border-2 border-accent-blue/50 dark:bg-slate-900 bg-slate-200 backdrop-blur-md flex items-center justify-center shadow-2xl z-10"
              style={{ boxShadow: '0 0 25px rgba(0, 242, 254, 0.4)' }}
            >
              <img
                src={profileImg}
                alt="Aryan Pal Portrait"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </motion.div>

            {/* Corner Bracket Elements */}
            <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-accent-blue z-20 pointer-events-none" />
            <div className="absolute -top-1 -right-1 w-6 h-6 border-t-2 border-r-2 border-accent-purple z-20 pointer-events-none" />
            <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-2 border-l-2 border-accent-neon z-20 pointer-events-none" />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-accent-blue z-20 pointer-events-none" />
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 pointer-events-none z-10">
        <span className="text-[9px] font-orbitron tracking-widest text-slate-500 uppercase">Scroll Down</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-5 h-8 border border-slate-700 rounded-full flex justify-center pt-1"
        >
          <div className="w-1 h-2 bg-accent-blue rounded-full" />
        </motion.div>
      </div>
    </section>
  );
};
