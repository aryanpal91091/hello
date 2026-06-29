import React from 'react';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaUsers, FaUserCheck } from 'react-icons/fa';

interface TimelineEvent {
  icon: React.ReactNode;
  role: string;
  organization: string;
  duration: string;
  description: string;
  tags: string[];
}

export const Experience: React.FC = () => {
  const experiences: TimelineEvent[] = [
    {
      icon: <FaUserCheck />,
      role: 'Active IEEE Student Member',
      organization: 'IEEE Student Branch',
      duration: 'February 2026 - Present',
      description: 'Engaging in technical webinars, workshops, and community initiatives. Participating in collaborative learning tracks focused on bio-inspired circuits and modern power systems.',
      tags: ['IEEE', 'Webinars', 'Community', 'Seminars']
    },
    {
      icon: <FaLaptopCode />,
      role: 'Personal Project Developer',
      organization: 'Independent Open Source',
      duration: 'June 2025 - Present',
      description: 'Creating, compiling, and managing personal tools focused on web scraping, text analytics, and exploratory data analysis. Structuring automation flows to collect, parse, and analyze digital publications.',
      tags: ['Python', 'Web Scraping', 'Data Analysis', 'Git', 'GitHub']
    },
    {
      icon: <FaUsers />,
      role: 'Collaborative Study Peer',
      organization: 'Acropolis Institute of Technology and Research',
      duration: '2024 - Present',
      description: 'Regularly practicing code problems, participating in algorithmic discussion groups, and sharing critiques to improve design quality. Designing modular workflows and solving structural calculations in C/C++.',
      tags: ['C/C++', 'Problem Solving', 'Data Structures', 'Peer Learning']
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-grid-cyber">
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-accent-purple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-orbitron text-gradient-purple-blue inline-block">
            Activities & Experience
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto mt-2" />
        </div>

        <div className="relative border-l-2 border-slate-700/50 light:border-slate-300/50 ml-4 md:ml-32 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              <span className="absolute -left-[17px] top-1.5 flex items-center justify-center w-8 h-8 rounded-full bg-slate-950 border-2 border-accent-blue text-accent-blue shadow-[0_0_10px_rgba(0,242,254,0.3)] z-10 text-xs">
                {exp.icon}
              </span>

              <div className="hidden md:block absolute -left-48 top-2 w-36 text-right text-xs font-orbitron font-semibold text-slate-400 light:text-slate-600 tracking-wider">
                {exp.duration}
              </div>

              <div className="glassmorphism p-6 rounded-2xl border border-white/5 hover:border-accent-purple/20 transition-all hover:scale-[1.01] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-accent-purple/5 rounded-full blur-xl pointer-events-none" />
                
                <span className="md:hidden block text-xs font-orbitron font-medium text-accent-blue tracking-wide mb-2">
                  {exp.duration}
                </span>

                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold font-orbitron text-slate-200 light:text-slate-800">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-accent-blue font-orbitron">
                      {exp.organization}
                    </p>
                  </div>
                </div>

                <p className="text-slate-400 light:text-slate-600 text-sm font-light leading-relaxed mb-4 text-justify">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-2.5 py-1 text-[10px] font-orbitron rounded bg-slate-900/40 light:bg-slate-200/50 border border-slate-700/20 light:border-slate-300/30 text-slate-400 light:text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
