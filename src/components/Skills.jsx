import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, BrainCircuit, Terminal } from 'lucide-react';

const Skills = () => {
  const [activeTab, setActiveTab] = useState('programming');

  const skillCategories = {
    programming: {
      title: "Programming Languages",
      icon: <Code2 className="text-blue-400" size={20} />,
      skills: [
        { name: "Java", level: 90 },
        { name: "C#", level: 85 },
        { name: "JavaScript", level: 80 },
        { name: "SQL", level: 85 },
        { name: "HTML", level: 95 },
        { name: "CSS", level: 90 }
      ]
    },
    frameworks: {
      title: "Frameworks & Tech",
      icon: <Server className="text-cyan-400" size={20} />,
      skills: [
        { name: "Spring Boot", level: 85 },
        { name: "ASP.NET Core", level: 80 },
        { name: "REST APIs", level: 88 },
        { name: "Razor Pages", level: 75 },
        { name: "Entity Framework", level: 80 },
        { name: "Git & GitHub", level: 90 }
      ]
    },
    databases: {
      title: "Databases",
      icon: <Database className="text-accent-orange" size={20} />,
      skills: [
        { name: "SQL Server", level: 85 },
        { name: "MySQL", level: 80 },
        { name: "In-Memory Database", level: 85 }
      ]
    },
    other: {
      title: "Other Skills",
      icon: <BrainCircuit className="text-white" size={20} />,
      skills: [
        { name: "Problem Solving", desc: "Expert at resolving algorithmic blocks and system logic errors." },
        { name: "Teamwork", desc: "Collaborating seamlessly in group environments, driving agile sprints, and coordinating deliverables." },
        { name: "Leadership", desc: "Taking initiative on system architectures and coordinating dev goals." },
        { name: "Agile Development", desc: "Familiar with Scrum rituals, sprint planning, and incremental deliverables." }
      ]
    }
  };

  const tabs = [
    { id: 'programming', name: 'Programming' },
    { id: 'frameworks', name: 'Frameworks' },
    { id: 'databases', name: 'Databases' },
    { id: 'other', name: 'Other Skills' }
  ];

  return (
    <section id="skills" className="py-20 relative overflow-hidden gradient-border-b">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="mb-12 text-center">
          <span className="font-mono text-cyan-400 text-xs font-semibold uppercase tracking-widest block mb-2">// Capabilities</span>
          <h2 className="text-3xl sm:text-4xl font-poppins font-extrabold text-white">
            Skills & Expertise
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mt-3 mx-auto rounded-full"></div>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 border ${
                activeTab === tab.id
                  ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20'
                  : 'bg-[#0c142b]/60 border-blue-500/10 text-slate-400 hover:text-slate-200 hover:border-blue-500/30'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Skills Container */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-panel p-6 sm:p-10 rounded-2xl border border-blue-500/10 shadow-2xl"
          >
            {/* Header info */}
            <div className="flex items-center gap-3 mb-8 border-b border-blue-500/10 pb-4">
              <div className="p-2 bg-blue-500/5 rounded-lg border border-blue-500/10">
                {skillCategories[activeTab].icon}
              </div>
              <h3 className="font-poppins font-extrabold text-lg text-white">
                {skillCategories[activeTab].title}
              </h3>
            </div>

            {/* List block */}
            {activeTab !== 'other' ? (
              // Progress bars layout for technical skills
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                {skillCategories[activeTab].skills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-semibold">
                      <span className="text-slate-200 flex items-center gap-1.5 font-mono">
                        <Terminal size={14} className="text-cyan-400" /> {skill.name}
                      </span>
                      <span className="text-cyan-300 font-mono text-xs">{skill.level}%</span>
                    </div>
                    <div className="h-[6px] bg-slate-900 rounded-full overflow-hidden relative border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={`h-full rounded-full ${
                          activeTab === 'programming' 
                            ? 'bg-gradient-to-r from-blue-600 to-cyan-400' 
                            : 'bg-gradient-to-r from-cyan-500 to-accent-orange'
                        }`}
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // Grid layouts for Other skills
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {skillCategories[activeTab].skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-5 rounded-xl border border-blue-500/10 bg-blue-950/20 hover:border-cyan-500/30 transition-all duration-300"
                  >
                    <h4 className="font-poppins font-extrabold text-white mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 inline-block"></span>
                      {skill.name}
                    </h4>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                      {skill.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
