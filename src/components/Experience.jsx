import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Cpu, Smartphone, Globe, Cloud, Sparkles, BookOpen } from 'lucide-react';

const Experience = () => {
  const education = [
    {
      title: "Bachelor of Information Technology",
      institution: "Current Student",
      period: "Ongoing",
      desc: "Developing a solid foundation in software architecture, database management systems, web development frameworks, algorithms, and cybersecurity."
    }
  ];

  const interests = [
    { name: "Software Engineering", icon: <Cpu size={16} className="text-blue-400" /> },
    { name: "Mobile Development", icon: <Smartphone size={16} className="text-cyan-400" /> },
    { name: "Web Development", icon: <Globe size={16} className="text-emerald-400" /> },
    { name: "Cloud Technologies", icon: <Cloud size={16} className="text-accent-orange" /> },
    { name: "Artificial Intelligence", icon: <Sparkles size={16} className="text-rose-400" /> }
  ];

  return (
    <section id="education" className="py-20 relative overflow-hidden gradient-border-b">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="mb-12 md:mb-16 text-center md:text-left">
          <span className="font-mono text-cyan-400 text-xs font-semibold uppercase tracking-widest block mb-2">// History & Interests</span>
          <h2 className="text-3xl sm:text-4xl font-poppins font-extrabold text-white">
            Education & Focus
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mt-3 mx-auto md:mx-0 rounded-full"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Education Timeline */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-6">
              <h3 className="text-xl font-poppins font-bold text-white flex items-center gap-3">
                <BookOpen size={20} className="text-blue-400" /> Academic Journey
              </h3>
              
              <div className="space-y-6 pl-4 border-l border-blue-500/10">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="relative pl-6 before:absolute before:left-[-21px] before:top-[6px] before:w-3 before:h-3 before:rounded-full before:bg-blue-500 before:border-2 before:border-dark-bg"
                  >
                    <div className="glass-panel p-6 rounded-xl border border-blue-500/10 hover:border-blue-500/20 transition-all">
                      <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                        <div>
                          <h4 className="font-poppins font-bold text-white text-base sm:text-lg">{edu.title}</h4>
                          <p className="text-xs font-mono text-cyan-400">{edu.institution}</p>
                        </div>
                        <span className="px-2.5 py-1 bg-blue-950/50 rounded-full text-[10px] font-mono text-slate-300 border border-blue-500/10">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{edu.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Focus Fields */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-6 sm:p-8 rounded-2xl border border-blue-500/10 shadow-xl"
            >
              <h3 className="text-lg font-poppins font-bold text-white mb-6 border-b border-blue-500/10 pb-3 flex items-center gap-2">
                <GraduationCap size={20} className="text-cyan-400" /> Focus Fields
              </h3>
              
              <ul className="space-y-4">
                {interests.map((interest) => (
                  <li 
                    key={interest.name} 
                    className="flex items-center gap-3 p-3 bg-blue-950/20 hover:bg-blue-950/40 rounded-lg border border-blue-500/5 hover:border-blue-500/15 transition-all group"
                  >
                    <div className="p-2 bg-blue-500/5 rounded border border-blue-500/10 group-hover:scale-105 transition-transform">
                      {interest.icon}
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
                      {interest.name}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;
