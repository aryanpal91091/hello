import React from 'react';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaAward, FaUsers, FaGlobe } from 'react-icons/fa';

interface Milestone {
  icon: React.ReactNode;
  year: string;
  title: string;
  org: string;
  description: string;
}

export const Achievements: React.FC = () => {
  const milestones: Milestone[] = [
    {
      icon: <FaAward className="text-yellow-400" />,
      year: 'May 2026',
      title: 'IEEE Bio-Inspired Circuits Keynote Completion',
      org: 'IEEE Educational Activities',
      description: 'Completed the professional development keynote regarding bio-inspired circuits and systems.'
    },
    {
      icon: <FaGlobe className="text-accent-blue" />,
      year: 'Feb 2026',
      title: 'Attended Scholars Colab Webinars',
      org: 'IEEE Delhi Section',
      description: 'Participated in the "Powering the Future: Innovations in Modern Power Systems" webinar to study energy automation solutions.'
    },
    {
      icon: <FaLaptopCode className="text-emerald-400" />,
      year: 'June 2025',
      title: 'Completed Web Scraping & Wrangling Pipelines',
      org: 'Open Source Personal Project Catalog',
      description: 'Built pipelines using BeautifulSoup, Requests, and Pandas to collect and store textual statistics in clean formats.'
    },
    {
      icon: <FaUsers className="text-accent-purple" />,
      year: 'September 2024',
      title: 'Initiated Collaborative Peer Discussions',
      org: 'AIML Student Circle',
      description: 'Engaged in peer programming circles and daily algorithmic mock test setups to refine complexity calculations.'
    }
  ];

  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-grid-cyber">
      <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-accent-neon/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-orbitron text-gradient-purple-blue inline-block">
            Achievements & Milestones
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto mt-2" />
        </div>

        {/* Timeline representation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {milestones.map((milestone, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glassmorphism p-6 rounded-2xl border border-white/5 flex flex-col justify-between hover:-translate-y-1.5 transition-transform duration-300 relative group overflow-hidden"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-accent-blue via-accent-purple to-accent-neon opacity-70" />

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold font-orbitron text-accent-blue px-2.5 py-1 rounded bg-accent-blue/10 border border-accent-blue/20">
                    {milestone.year}
                  </span>
                  <span className="text-xl p-2 rounded-lg bg-slate-900/50 light:bg-slate-200/50 border border-slate-700/30 light:border-slate-300/30">
                    {milestone.icon}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-bold font-orbitron text-slate-100 light:text-slate-800 leading-snug">
                    {milestone.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-400 light:text-slate-600 uppercase tracking-wider font-orbitron">
                    {milestone.org}
                  </p>
                </div>

                <p className="text-slate-400 light:text-slate-600 text-xs font-light leading-relaxed">
                  {milestone.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
