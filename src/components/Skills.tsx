import React from 'react';
import { motion } from 'framer-motion';
import { FaJava, FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaBrain, FaRobot, FaGithub, FaDatabase, FaJs, FaLaptopCode, FaFileExcel } from 'react-icons/fa';
import { SiPython, SiCplusplus, SiMongodb, SiJupyter, SiExpress, SiTailwindcss } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

interface Skill {
  name: string;
  icon: React.ReactNode;
  level: number;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

export const Skills: React.FC = () => {
  const categories: SkillCategory[] = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Python', icon: <SiPython className="text-emerald-400" />, level: 90 },
        { name: 'C / C++', icon: <SiCplusplus className="text-blue-500" />, level: 85 },
        { name: 'Java', icon: <FaJava className="text-orange-500" />, level: 75 },
        { name: 'JavaScript', icon: <FaJs className="text-yellow-400" />, level: 80 },
      ]
    },
    {
      title: 'Frontend Web Dev',
      skills: [
        { name: 'HTML5', icon: <FaHtml5 className="text-orange-600" />, level: 95 },
        { name: 'CSS3', icon: <FaCss3Alt className="text-sky-500" />, level: 90 },
        { name: 'React (V19)', icon: <FaReact className="text-cyan-400" />, level: 85 },
        { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-sky-400" />, level: 88 },
      ]
    },
    {
      title: 'Backend & Database',
      skills: [
        { name: 'Node.js', icon: <FaNodeJs className="text-emerald-500" />, level: 75 },
        { name: 'Express.js', icon: <SiExpress className="text-slate-300" />, level: 70 },
        { name: 'MongoDB', icon: <SiMongodb className="text-emerald-600" />, level: 78 },
        { name: 'SQL', icon: <FaDatabase className="text-amber-500" />, level: 80 },
      ]
    },
    {
      title: 'Artificial Intelligence & ML',
      skills: [
        { name: 'Machine Learning', icon: <FaBrain className="text-fuchsia-400" />, level: 88 },
        { name: 'Artificial Intelligence', icon: <FaRobot className="text-indigo-400" />, level: 85 },
      ]
    },
    {
      title: 'Tools & Environments',
      skills: [
        { name: 'Git & GitHub', icon: <FaGithub className="text-slate-300" />, level: 90 },
        { name: 'Jupyter Notebook', icon: <SiJupyter className="text-orange-600" />, level: 85 },
        { name: 'Visual Studio / Code', icon: <VscVscode className="text-sky-500" />, level: 85 },
        { name: 'Advanced Excel', icon: <FaFileExcel className="text-emerald-500" />, level: 80 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-grid-cyber">
      <div className="absolute top-1/4 left-10 w-[200px] h-[200px] bg-accent-blue/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[250px] h-[250px] bg-accent-neon/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-orbitron text-gradient-purple-blue inline-block">
            Skills & Expertise
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto mt-2" />
        </div>

        <div className="space-y-16">
          {categories.map((category, catIdx) => (
            <div key={catIdx} className="space-y-6">
              <h3 className="text-lg font-bold font-orbitron text-slate-300 light:text-slate-700 tracking-wider pl-3 border-l-4 border-accent-blue">
                {category.title}
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {category.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skillIdx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: skillIdx * 0.05 }}
                    className="glassmorphism p-5 rounded-xl border border-white/5 flex flex-col justify-between hover:scale-[1.02] hover:border-accent-purple/35 transition-all glow-border"
                  >
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl p-2 rounded-lg bg-slate-900/40 light:bg-slate-200/40 border border-slate-700/20 light:border-slate-300/20">
                          {skill.icon}
                        </span>
                        <span className="text-sm font-bold font-orbitron text-slate-200 light:text-slate-800">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-xs font-semibold font-orbitron text-accent-blue bg-accent-blue/10 px-2 py-0.5 rounded border border-accent-blue/20">
                        {skill.level}%
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="w-full h-1.5 bg-slate-900/60 light:bg-slate-200/60 rounded-full overflow-hidden border border-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
                          className="h-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-neon rounded-full"
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
