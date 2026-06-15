import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Compass, Target, GraduationCap, MapPin } from 'lucide-react';

const About = () => {
  const qualities = [
    { 
      icon: <Shield size={24} className="text-blue-400" />, 
      title: "Discipline", 
      desc: "Rigorous self-management and focused attention translates into structured, reliable, and clean coding habits."
    },
    { 
      icon: <Users size={24} className="text-cyan-400" />, 
      title: "Teamwork", 
      desc: "Working with peer developers directly translates into agile team synergy, effective communication, and project success."
    },
    { 
      icon: <Compass size={24} className="text-accent-orange" />, 
      title: "Resilience", 
      desc: "Handling tight deadlines and system setbacks builds perseverance to tackle complex bugs and logical challenges."
    },
    { 
      icon: <Target size={24} className="text-white" />, 
      title: "Leadership", 
      desc: "Taking ownership of project modules, driving architectural designs, and coordinating group development goals."
    }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden gradient-border-b">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="mb-12 md:mb-16 text-center md:text-left">
          <span className="font-mono text-cyan-400 text-xs font-semibold uppercase tracking-widest block mb-2">// Who I Am</span>
          <h2 className="text-3xl sm:text-4xl font-poppins font-extrabold text-white">
            About Me
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mt-3 mx-auto md:mx-0 rounded-full"></div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block: Biography Description */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-6 sm:p-8 rounded-2xl border border-blue-500/10 shadow-xl space-y-6"
            >
              <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
                I am an IT student passionate about software development and building impactful digital solutions. I have a strong interest in mobile and web application development, especially using Java and modern technologies. I enjoy working on real-world projects, improving my problem-solving skills, and continuously learning new tools and frameworks.
              </p>
              
              <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
                I am currently looking for internship opportunities, collaborations, and software development projects where I can grow as a developer while contributing to meaningful solutions.
              </p>

              {/* Status Badges */}
              <div className="pt-4 border-t border-blue-500/10 flex flex-wrap gap-4 text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5 bg-blue-950/40 px-3 py-1.5 rounded-full border border-blue-500/10">
                  <GraduationCap size={14} className="text-cyan-400" /> BIT Student
                </span>
                <span className="flex items-center gap-1.5 bg-blue-950/40 px-3 py-1.5 rounded-full border border-blue-500/10">
                  💻 Open to Work
                </span>
                <span className="flex items-center gap-1.5 bg-blue-950/40 px-3 py-1.5 rounded-full border border-blue-500/10">
                  <MapPin size={14} className="text-accent-orange" /> Kigali, Rwanda
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Block: Core Athletic & Developer Qualities Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {qualities.map((q, index) => (
              <motion.div
                key={q.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-panel p-5 rounded-xl border border-blue-500/10 flex flex-col justify-between h-48 hover:border-cyan-500/30 transition-all duration-300 group"
              >
                <div className="p-2.5 bg-blue-500/5 group-hover:bg-blue-500/10 rounded-lg border border-blue-500/10 w-fit transition-all duration-300">
                  {q.icon}
                </div>
                <div>
                  <h3 className="font-poppins font-bold text-lg text-white mb-1 group-hover:text-cyan-400 transition-colors duration-300">
                    {q.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {q.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
