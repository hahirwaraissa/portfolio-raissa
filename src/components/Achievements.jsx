import React from 'react';
import { motion } from 'framer-motion';
import { Code, BookOpen, Users, Compass } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      id: 1,
      title: "Software Development Projects",
      icon: <Code className="text-blue-400" size={24} />,
      badge: "Hands-on Experience",
      desc: "Architected and delivered multiple full-stack and API systems such as MindBridge and Smart Meal QR Planner.",
      glow: "group-hover:border-blue-500/30 shadow-blue-500/5"
    },
    {
      id: 2,
      title: "Continuous Learning",
      icon: <BookOpen className="text-cyan-400" size={24} />,
      badge: "Skill Evolution",
      desc: "Consistently mastering new frameworks (Spring Boot, ASP.NET Core, EF Core) alongside academic milestones.",
      glow: "group-hover:border-cyan-400/30 shadow-cyan-400/5"
    },
    {
      id: 3,
      title: "Team Collaboration",
      icon: <Users className="text-emerald-400" size={24} />,
      badge: "Agile Synergy",
      desc: "Demonstrated success working in cross-functional structures, agile developer team setups, and academic projects.",
      glow: "group-hover:border-emerald-400/30 shadow-emerald-400/5"
    },
    {
      id: 4,
      title: "Problem Solver",
      icon: <Compass className="text-rose-400" size={24} />,
      badge: "Logic Mastery",
      desc: "Passionate about finding elegant, performant solutions for complex logical blocks, routing issues, and concurrency.",
      glow: "group-hover:border-rose-400/30 shadow-rose-400/5"
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden gradient-border-b">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="mb-12 text-center">
          <span className="font-mono text-cyan-400 text-xs font-semibold uppercase tracking-widest block mb-2">// Milestones</span>
          <h2 className="text-3xl sm:text-4xl font-poppins font-extrabold text-white">
            Core Achievements
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mt-3 mx-auto rounded-full"></div>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {achievements.map((ach, index) => {
            return (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`glass-panel p-6 rounded-2xl border border-blue-500/10 flex flex-col justify-between hover:bg-blue-950/20 hover:scale-[1.02] shadow-xl group transition-all duration-300 ${ach.glow}`}
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-blue-500/5 rounded-xl border border-blue-500/10 group-hover:bg-blue-500/10 transition-colors">
                      {ach.icon}
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold border border-slate-800 px-2 py-0.5 rounded">
                      {ach.badge}
                    </span>
                  </div>

                  <h3 className="font-poppins font-bold text-white text-base sm:text-lg group-hover:text-cyan-400 transition-colors duration-300">
                    {ach.title}
                  </h3>
                </div>

                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mt-4">
                  {ach.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
