import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

interface Project {
  id: number;
  title: string;
  category: 'analytics' | 'nlp';
  description: string;
  image: string;
  points: string[];
  tags: string[];
  github: string;
  demo: string;
}

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'analytics' | 'nlp'>('all');

  const projects: Project[] = [
    {
      id: 1,
      title: 'Web Scraping & Text Analytics Project',
      category: 'nlp',
      description: 'A Python-based workflow system that harvests article structures and evaluates semantic metadata.',
      image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=600',
      points: [
        'Developed a Python-based solution to scrape articles and structured data using Requests and BeautifulSoup.',
        'Implemented data extraction workflows to collect, parse, and store text data in structured CSV/text formats.',
        'Built a word frequency analysis pipeline to identify keyword distribution, enabling insights into content trends.',
        'Automated reading/writing of raw text logs to prepare inputs for downstream NLP pipelines.'
      ],
      tags: ['Python', 'BeautifulSoup', 'Requests', 'Text Analytics', 'Word Frequency', 'Data Cleaning', 'GitHub'],
      github: 'https://github.com/aryan-pal',
      demo: '#'
    },
    {
      id: 2,
      title: 'Data Wrangling & Analysis Project',
      category: 'analytics',
      description: 'An end-to-end data pipeline implementing cleaning, validation, and statistical correlation modeling.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600',
      points: [
        'Performed data acquisition and wrangling on multi-source datasets using Pandas and NumPy to ensure high data reliability.',
        'Applied cleaning techniques including outlier detection, missing value imputation, and correlation checks.',
        'Conducted descriptive analysis (mean, skewness, covariance) to extract domain-specific insights.',
        'Combined scattered records through relational joins and concatenations to assemble clean analysis models.'
      ],
      tags: ['Python', 'Pandas', 'NumPy', 'Data Wrangling', 'Outlier Detection', 'Correlation Analysis', 'Jupyter', 'GitHub'],
      github: 'https://github.com/aryan-pal',
      demo: '#'
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] bg-accent-blue/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-[350px] h-[350px] bg-accent-neon/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-orbitron text-gradient-purple-blue inline-block">
            Featured Projects
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto mt-2" />
          <p className="text-slate-400 light:text-slate-600 mt-4 max-w-xl mx-auto font-light text-sm">
            Showcasing Python development, data wrangling pipelines, and text analysis implementations.
          </p>
        </div>

        {/* Project Filters */}
        <div className="flex justify-center items-center space-x-4 mb-16">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-5 py-2 rounded-full font-orbitron text-xs font-semibold tracking-wider transition-all border ${
              activeFilter === 'all'
                ? 'bg-gradient-to-r from-accent-blue to-accent-purple text-dark-bg border-transparent shadow-[0_0_15px_rgba(0,242,254,0.25)]'
                : 'glassmorphism border-white/5 text-slate-400 light:text-slate-600 hover:text-accent-blue hover:border-accent-blue/35'
            }`}
          >
            All Projects
          </button>
          <button
            onClick={() => setActiveFilter('analytics')}
            className={`px-5 py-2 rounded-full font-orbitron text-xs font-semibold tracking-wider transition-all border ${
              activeFilter === 'analytics'
                ? 'bg-gradient-to-r from-accent-blue to-accent-purple text-dark-bg border-transparent shadow-[0_0_15px_rgba(0,242,254,0.25)]'
                : 'glassmorphism border-white/5 text-slate-400 light:text-slate-600 hover:text-accent-blue hover:border-accent-blue/35'
            }`}
          >
            Data Analytics
          </button>
          <button
            onClick={() => setActiveFilter('nlp')}
            className={`px-5 py-2 rounded-full font-orbitron text-xs font-semibold tracking-wider transition-all border ${
              activeFilter === 'nlp'
                ? 'bg-gradient-to-r from-accent-blue to-accent-purple text-dark-bg border-transparent shadow-[0_0_15px_rgba(0,242,254,0.25)]'
                : 'glassmorphism border-white/5 text-slate-400 light:text-slate-600 hover:text-accent-blue hover:border-accent-blue/35'
            }`}
          >
            Automation & NLP
          </button>
        </div>

        {/* Projects Grid with Framer Motion Animate Presence */}
        <motion.div 
          layout
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group glassmorphism rounded-2xl overflow-hidden border border-white/5 flex flex-col hover:shadow-[0_15px_35px_rgba(0,242,254,0.08)] light:hover:shadow-[0_15px_35px_rgba(79,172,254,0.1)] transition-all duration-300 relative"
              >
                {/* Image cover overlay */}
                <div className="h-60 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030014]/90 via-[#030014]/30 to-transparent z-10" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 z-20 flex gap-2">
                    <span className="px-3 py-1 text-[9px] font-orbitron font-bold tracking-widest rounded bg-slate-950/70 border border-white/10 text-accent-blue backdrop-blur-sm uppercase">
                      {project.category === 'nlp' ? 'Automation & NLP' : 'Data Analytics'}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-8 flex flex-col justify-between flex-grow space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-xl sm:text-2xl font-bold font-orbitron text-slate-100 light:text-slate-800">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 light:text-slate-600 text-sm leading-relaxed font-light font-orbitron italic">
                      "{project.description}"
                    </p>
                    
                    {/* Key implementation points */}
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-300 light:text-slate-700 font-light list-inside leading-relaxed text-justify">
                      {project.points.map((pt, pidx) => (
                        <li key={pidx} className="relative pl-5 before:content-['⚡'] before:absolute before:left-0 before:text-accent-blue before:text-[10px]">
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technical tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag, tagIdx) => (
                      <span 
                        key={tagIdx}
                        className="px-2.5 py-1 text-[10px] rounded bg-slate-900/60 light:bg-slate-200/60 border border-slate-800/20 light:border-slate-300/30 text-slate-400 light:text-slate-600 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center justify-between pt-5 border-t border-slate-800/30 light:border-slate-300/30">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center space-x-2 text-sm text-slate-400 light:text-slate-600 hover:text-white light:hover:text-black transition-colors"
                    >
                      <FaGithub size={16} />
                      <span className="font-orbitron font-semibold tracking-wide">Repository</span>
                    </a>

                    <a
                      href={project.demo}
                      className="flex items-center space-x-2 text-sm text-accent-blue hover:text-accent-purple transition-colors"
                      onClick={(e) => {
                        if (project.demo === '#') e.preventDefault();
                      }}
                    >
                      <FaExternalLinkAlt size={12} />
                      <span className="font-orbitron font-semibold tracking-wide">Live Demo</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
