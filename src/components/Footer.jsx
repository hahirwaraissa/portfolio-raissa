import React from 'react';
import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const Footer = () => {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="relative py-12 border-t border-blue-500/10 bg-[#040814]">

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        
        {/* Author Credit */}
        <div className="text-center md:text-left space-y-1">
          <p className="text-slate-400 text-xs sm:text-sm">
            Designed & Developed by <span className="text-white font-semibold">HAHIRWA Raissa</span> © 2026
          </p>
          <p className="text-[10px] font-mono text-slate-600">
            Build // Deploy // Innovate
          </p>
        </div>

        {/* Links and Actions */}
        <div className="flex items-center gap-6">
          <div className="flex gap-4">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-500 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon size={18} />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-500 hover:text-cyan-400 transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={18} />
            </a>
          </div>

          <button
            onClick={handleScrollToTop}
            className="p-2.5 bg-blue-950/40 hover:bg-blue-900/40 border border-blue-500/15 rounded-lg text-cyan-400 hover:text-white transition-all hover:scale-105"
            aria-label="Scroll to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
