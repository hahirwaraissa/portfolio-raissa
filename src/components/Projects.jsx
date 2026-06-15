import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Heart, QrCode, Trophy, ShieldCheck, Terminal } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "MindBridge",
      desc: "A digital mental wellness platform connecting users with mental health resources, support networks, and professional counseling.",
      tech: ["Spring Boot", "React", "REST APIs", "MySQL", "Tailwind CSS"],
      demoLink: "https://github.com",
      githubLink: "https://github.com",
      icon: <Heart size={36} className="text-rose-400" />,
      gradient: "from-rose-500/20 via-blue-600/10 to-[#040814]",
      border: "hover:border-rose-500/30",
      svgPattern: (
        <svg className="w-full h-full opacity-10" viewBox="0 0 100 100" fill="none" stroke="currentColor">
          <path d="M10 50 Q 25 50 30 35 T 40 65 T 50 20 T 60 80 T 70 45 T 75 50 L 90 50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      id: 2,
      title: "Smart Meal QR Planner",
      desc: "A QR-powered meal planning system that helps Rwandan families prepare balanced diets using local foods and custom generated meal paths.",
      tech: ["ASP.NET Core", "Razor Pages", "SQL Server", "EF Core", "Tailwind CSS"],
      demoLink: "https://github.com",
      githubLink: "https://github.com",
      icon: <QrCode size={36} className="text-emerald-400" />,
      gradient: "from-emerald-500/20 via-blue-600/10 to-[#040814]",
      border: "hover:border-emerald-500/30",
      svgPattern: (
        <svg className="w-full h-full opacity-10" viewBox="0 0 100 100" fill="none" stroke="currentColor">
          <rect x="25" y="25" width="50" height="50" rx="4" strokeWidth="2" />
          <rect x="35" y="35" width="12" height="12" fill="currentColor" />
          <rect x="53" y="35" width="12" height="12" fill="currentColor" />
          <rect x="35" y="53" width="12" height="12" fill="currentColor" />
        </svg>
      )
    },
    {
      id: 3,
      title: "BAL Fan Engagement Platform",
      desc: "A digital fan engagement platform for Basketball Africa League featuring mini-games, fan rewards, live scores, and interactive experiences.",
      tech: ["React", "CSS Grid", "REST APIs", "Node.js", "In-Memory DB"],
      demoLink: "https://github.com",
      githubLink: "https://github.com",
      icon: <Trophy size={36} className="text-accent-orange" />,
      gradient: "from-accent-orange/20 via-blue-600/10 to-[#040814]",
      border: "hover:border-accent-orange/30",
      svgPattern: (
        <svg className="w-full h-full opacity-10" viewBox="0 0 100 100" fill="none" stroke="currentColor">
          <circle cx="50" cy="50" r="30" strokeWidth="2" />
          <path d="M 20 50 Q 50 50 80 50 M 50 20 Q 50 50 50 80" strokeWidth="1.5" />
          <path d="M 28 28 Q 50 50 72 72 M 28 82 Q 50 50 72 18" strokeWidth="1.5" />
        </svg>
      )
    },
    {
      id: 4,
      title: "Idempotency Gateway API",
      desc: "A high-performance backend payment gateway ensuring duplicate payment prevention using idempotent request verification and API headers.",
      tech: ["ASP.NET Core Web API", "Entity Framework", "SQL Server", "REST APIs"],
      demoLink: "https://github.com",
      githubLink: "https://github.com",
      icon: <ShieldCheck size={36} className="text-cyan-400" />,
      gradient: "from-cyan-500/20 via-blue-600/10 to-[#040814]",
      border: "hover:border-cyan-500/30",
      svgPattern: (
        <svg className="w-full h-full opacity-10" viewBox="0 0 100 100" fill="none" stroke="currentColor">
          <path d="M50 15 L80 25 V55 C80 72 67 85 50 90 C33 85 20 72 20 55 V25 Z" strokeWidth="2" strokeLinejoin="round" />
          <path d="M 38 48 L 46 56 L 62 40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    }
  ];

  return (
    <section id="projects" className="py-20 relative overflow-hidden gradient-border-b">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="mb-12 md:mb-16 text-center md:text-left">
          <span className="font-mono text-cyan-400 text-xs font-semibold uppercase tracking-widest block mb-2">// Featured Creations</span>
          <h2 className="text-3xl sm:text-4xl font-poppins font-extrabold text-white">
            Projects
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mt-3 mx-auto md:mx-0 rounded-full"></div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`glass-panel rounded-2xl border border-blue-500/10 overflow-hidden flex flex-col justify-between transition-all duration-500 ${project.border} group`}
            >
              <div>
                {/* Simulated Project Header Image with gradients & SVG patterns */}
                <div className={`h-48 relative overflow-hidden bg-gradient-to-b ${project.gradient} flex items-center justify-center border-b border-blue-500/10`}>
                  {/* Subtle Background SVG Pattern */}
                  <div className="absolute inset-0 w-full h-full text-slate-500 group-hover:scale-105 transition-transform duration-700">
                    {project.svgPattern}
                  </div>
                  
                  {/* Glowing Project Icon */}
                  <div className="relative p-5 bg-[#040814]/80 rounded-2xl border border-white/5 shadow-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-500">
                    <div className="absolute inset-0 rounded-2xl bg-blue-500/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    {project.icon}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-8 space-y-4">
                  <h3 className="text-xl sm:text-2xl font-poppins font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {project.desc}
                  </p>
                </div>
              </div>

              {/* Technologies & Footer Buttons */}
              <div className="p-6 sm:p-8 pt-0 space-y-6">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-2.5 py-1 rounded bg-blue-950/40 border border-blue-500/10 font-mono text-[10px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-2 border-t border-blue-500/5">
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-md hover:shadow-blue-500/15"
                  >
                    <ExternalLink size={14} /> View Demo
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 bg-[#0c142b]/60 hover:bg-[#101d3b]/80 border border-blue-500/20 hover:border-cyan-500/40 text-slate-300 hover:text-white font-semibold text-xs sm:text-sm rounded-lg flex items-center justify-center gap-1.5 transition-all"
                  >
                    <GithubIcon size={14} /> GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
