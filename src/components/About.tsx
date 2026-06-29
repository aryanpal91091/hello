import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaBrain, FaSearch } from 'react-icons/fa';

export const About: React.FC = () => {
  const coreStrengths = [
    {
      icon: <FaCode className="text-accent-blue" size={20} />,
      title: 'Python Development',
      desc: 'Writing clean, efficient, and well-documented Python code using robust OOP principles.'
    },
    {
      icon: <FaBrain className="text-accent-purple" size={20} />,
      title: 'Problem Solving',
      desc: 'Solving real-world numerical and logical problems using data-driven algorithms.'
    },
    {
      icon: <FaSearch className="text-accent-neon" size={20} />,
      title: 'Web Scraping & Analytics',
      desc: 'Parsing complex markup, mining text libraries, and extracting semantic insights.'
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-purple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-orbitron text-gradient-purple-blue inline-block">
            About Me
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Summary Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glassmorphism p-8 md:p-10 rounded-2xl h-full flex flex-col justify-between border border-white/5 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-blue/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="space-y-6">
                <div className="flex items-center space-x-2 text-accent-blue font-orbitron font-semibold tracking-wider text-sm uppercase">
                  <span>Professional Summary</span>
                </div>
                
                <h3 className="text-2xl sm:text-3xl font-extrabold font-orbitron text-slate-100 dark:text-slate-100 light:text-slate-800 leading-snug">
                  Enthusiastic Python Developer & <span className="text-gradient-purple-blue">AIML Engineer</span>
                </h3>
                
                <p className="text-slate-300 light:text-slate-700 leading-relaxed font-light text-justify text-sm sm:text-base">
                  Enthusiastic and detail-oriented Entry-Level Python Developer with a strong foundation in 
                  programming fundamentals and problem-solving. Proficient in writing clean, efficient, and 
                  well-documented Python code. Skilled in working with libraries like Pandas, NumPy and 
                  familiar with version control tools like Git. Eager to contribute to real-world projects, learn 
                  from experienced developers, and grow in a collaborative environment. Passionate about 
                  building scalable solutions and continuously improving coding skills. Looking for an opportunity 
                  to kickstart a career in software development.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800/30 light:border-slate-300/30 flex flex-wrap gap-x-8 gap-y-4 text-xs font-orbitron tracking-wide text-slate-400 light:text-slate-500">
                <div>
                  <span className="text-slate-500 mr-2">LOCATION:</span>
                  <span className="font-semibold text-slate-300 light:text-slate-700">Dewas, India</span>
                </div>
                <div>
                  <span className="text-slate-500 mr-2">FIELD:</span>
                  <span className="font-semibold text-slate-300 light:text-slate-700">AI / ML & Full Stack</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick core strengths list */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col justify-center space-y-6"
          >
            <h4 className="text-lg font-bold font-orbitron text-slate-200 light:text-slate-800 px-1">
              Core Passions & Strengths
            </h4>
            
            <div className="space-y-4">
              {coreStrengths.map((item, idx) => (
                <div
                  key={idx}
                  className="glassmorphism p-5 rounded-xl border border-white/5 flex items-start space-x-4 hover:border-accent-purple/20 transition-colors"
                >
                  <div className="p-2.5 rounded-lg bg-slate-900/60 light:bg-slate-200/60 border border-slate-800/30 light:border-slate-300/30 text-accent-blue flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h5 className="text-sm font-bold font-orbitron text-slate-200 light:text-slate-800">
                      {item.title}
                    </h5>
                    <p className="text-xs text-slate-400 light:text-slate-600 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
