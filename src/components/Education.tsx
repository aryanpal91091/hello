import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  result: string;
  details: string;
}

export const Education: React.FC = () => {
  const educationList: EducationItem[] = [
    {
      degree: 'B.Tech in Artificial Intelligence & Machine Learning (AIML)',
      institution: 'Acropolis Institute of Technology and Research',
      duration: '2024 - 2028 (Currently Pursuing)',
      result: 'Degree Track: Bachelor of Technology',
      details: 'Studying foundational neural structures, supervised algorithms, statistical preprocessing, linear calculations, and programming structures in C++ and Python.'
    },
    {
      degree: 'Class XII (Senior Secondary School)',
      institution: 'Science Stream (CBSE / State Board)',
      duration: '2022 - 2024',
      result: 'Percentage: 69.0%',
      details: 'Core subjects: Mathematics, Physics, Chemistry, Computer Science.'
    },
    {
      degree: 'Class X (Secondary School)',
      institution: 'CBSE / State Board',
      duration: '2020 - 2022',
      result: 'Percentage: 65.0%',
      details: 'General core studies, foundational science and mathematics.'
    }
  ];

  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-accent-purple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-orbitron text-gradient-purple-blue inline-block">
            Education Timeline
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto mt-2" />
        </div>

        <div className="relative border-l-2 border-slate-700/50 light:border-slate-300/50 ml-4 space-y-10">
          {educationList.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Cap marker icon */}
              <span className="absolute -left-[17px] top-1 flex items-center justify-center w-8 h-8 rounded-full bg-slate-950 border-2 border-accent-purple text-accent-purple shadow-[0_0_10px_rgba(168,85,247,0.3)] z-10">
                <FaGraduationCap size={14} />
              </span>

              {/* Card wrapper */}
              <div className="glassmorphism p-6 rounded-2xl border border-white/5 hover:border-accent-blue/20 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-bold font-orbitron text-slate-200 light:text-slate-800">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-semibold text-slate-400 light:text-slate-600">
                      {edu.institution}
                    </p>
                  </div>
                  <span className="text-xs font-orbitron font-semibold text-accent-blue px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 self-start sm:self-auto shadow-[0_0_10px_rgba(0,242,254,0.05)]">
                    {edu.duration}
                  </span>
                </div>

                <p className="text-sm font-bold font-orbitron text-accent-purple mb-3">
                  {edu.result}
                </p>

                <p className="text-slate-400 light:text-slate-600 text-sm font-light leading-relaxed text-justify">
                  {edu.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
