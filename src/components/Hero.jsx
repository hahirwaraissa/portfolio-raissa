import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Code, Award, ArrowUpRight, Download } from 'lucide-react';

const Hero = () => {
  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="min-h-screen relative flex items-center pt-24 pb-12 overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-blue-600/10 blur-[80px]"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Text Content */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 font-mono text-xs font-semibold uppercase tracking-wider mb-6 w-fit"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
            Open for Internships & Collaborations
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-poppins font-black tracking-tight mb-4"
          >
            <span className="text-slate-300 block text-2xl sm:text-3xl font-normal tracking-wide font-sans mb-1">Hi, I am</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-cyan-400">
              HAHIRWA Raissa
            </span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl md:text-2xl font-mono font-medium text-cyan-400 mb-6 flex flex-wrap items-center gap-2 sm:gap-3"
          >
            <span>IT Student</span>
            <span className="text-slate-700">|</span>
            <span>Software Developer</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8 max-w-xl"
          >
            I am an IT student passionate about software development and building impactful digital solutions. I enjoy creating mobile and web applications that solve real-world problems while continuously improving my technical skills.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, 'projects')}
              className="px-6 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold rounded-lg shadow-lg shadow-blue-500/20 hover:shadow-cyan-500/30 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 group text-sm"
            >
              View Projects
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <a
              href="/My resume.wps"
              download="HAHIRWA_Raissa_Resume.wps"
              className="px-6 py-3.5 bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/35 hover:border-cyan-400 text-cyan-300 hover:text-white font-semibold rounded-lg transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 text-sm"
            >
              <Download size={18} />
              Download Resume
            </a>
            
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, 'contact')}
              className="px-6 py-3.5 bg-[#0c142b]/60 hover:bg-[#101d3b]/80 border border-blue-500/20 hover:border-cyan-500/40 text-slate-300 hover:text-white font-semibold rounded-lg transition-all duration-300 hover:-translate-y-0.5 text-sm"
            >
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* Right Column: Code Editor Mockup Illustration */}
        <div className="lg:col-span-5 relative w-full flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-md glass-panel rounded-xl shadow-2xl overflow-hidden border border-blue-500/15 relative"
          >
            {/* Window bar */}
            <div className="bg-[#070b16] px-4 py-3 flex items-center justify-between border-b border-blue-500/10">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/70 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500/70 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-green-500/70 inline-block"></span>
              </div>
              <div className="font-mono text-xs text-slate-500 flex items-center gap-1">
                <Terminal size={12} className="text-cyan-400" /> RaissaPortfolio.java
              </div>
              <div className="w-8"></div>
            </div>

            {/* Editor Content */}
            <div className="p-5 font-mono text-xs sm:text-sm text-slate-400 overflow-x-auto leading-relaxed">
              <div className="text-slate-600">1 &nbsp;<span className="text-blue-400">package</span> com.raissa.portfolio;</div>
              <div className="text-slate-600">2</div>
              <div className="text-slate-600">3 &nbsp;<span className="text-blue-400">public class</span> <span className="text-yellow-300">Developer</span> &#123;</div>
              <div className="text-slate-600">4 &nbsp; &nbsp; &nbsp;<span className="text-blue-400">private</span> String name = <span className="text-green-300">"Hahirwa Raissa"</span>;</div>
              <div className="text-slate-600">5 &nbsp; &nbsp; &nbsp;<span className="text-blue-400">private</span> String role = <span className="text-green-300">"IT & Software Developer"</span>;</div>
              <div className="text-slate-600">6 &nbsp; &nbsp; &nbsp;<span className="text-blue-400">private</span> String location = <span className="text-green-300">"Kigali, Rwanda"</span>;</div>
              <div className="text-slate-600">7</div>
              <div className="text-slate-600">8 &nbsp; &nbsp; &nbsp;<span className="text-blue-400">public void</span> <span className="text-yellow-300">codeAndBuild</span>() &#123;</div>
              <div className="text-slate-600">9 &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;System.out.println(<span className="text-cyan-300">"Building digital solutions..."</span>);</div>
              <div className="text-slate-600">10 &nbsp; &nbsp; &nbsp; &nbsp; System.out.println(<span className="text-blue-400">"Solving real-world problems..."</span>);</div>
              <div className="text-slate-600">11 &nbsp; &nbsp;  &#125;</div>
              <div className="text-slate-600">12 &nbsp;&#125;</div>
            </div>

            {/* Interactive Stats Panel */}
            <div className="bg-[#070b16] px-5 py-4 border-t border-blue-500/10 flex justify-between items-center text-xs font-mono">
              <div className="flex items-center gap-1.5 text-blue-400">
                <Code size={14} /> Java 21
              </div>
              <div className="flex items-center gap-1.5 text-cyan-400">
                <Award size={14} /> IT Student
              </div>
            </div>
          </motion.div>
          
          {/* Floating Accents */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -top-6 -right-4 bg-gradient-to-br from-blue-600 to-cyan-500 p-2.5 rounded-lg border border-blue-400/20 shadow-lg hidden sm:block"
          >
            <Code size={20} className="text-white" />
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute -bottom-4 -left-4 bg-[#0c142b] p-3 rounded-full border border-blue-500/30 shadow-lg flex items-center justify-center hidden sm:block"
          >
            <Terminal size={20} className="text-cyan-400" />
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
