import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  
  const greetings = [
    "System.out.println('Hello World');",
    "Console.WriteLine(\"Welcome\");",
    "const developer = new Developer();",
    "SELECT * FROM future WHERE growth = true;",
    "Ready to Launch..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500); // Small buffer before hiding
          return 100;
        }
        // Accelerate near the end
        const increment = prev > 70 ? Math.floor(Math.random() * 8) + 3 : Math.floor(Math.random() * 5) + 1;
        return Math.min(prev + increment, 100);
      });
    }, 60);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    const textInterval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % greetings.length);
    }, 1200);
    return () => textInterval.clearInterval;
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#040814]"
      exit={{ opacity: 0, y: -50, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="relative flex flex-col items-center max-w-md px-6 text-center">
        {/* Animated Code and Target Hybrid Icon */}
        <motion.div 
          className="relative w-24 h-24 mb-8"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          {/* Glowing background ring */}
          <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-xl animate-pulse"></div>
          
          <svg className="w-full h-full text-blue-500" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Outer Circle (Globe/Target) */}
            <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2.5" className="opacity-80" />
            
            {/* Grid Coordinates */}
            <path d="M 5 50 Q 50 50 95 50" stroke="currentColor" strokeWidth="1.5" className="opacity-30" />
            <path d="M 50 5 Q 50 50 50 95" stroke="currentColor" strokeWidth="1.5" className="opacity-30" />
            <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className="opacity-30" />
            
            {/* Interactive Code Overlay in center */}
            <rect x="30" y="38" width="40" height="24" rx="4" fill="#040814" stroke="#06B6D4" strokeWidth="2" />
            <path d="M 38 46 L 43 50 L 38 54 M 62 46 L 57 50 L 62 54" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="52" y1="45" x2="48" y2="55" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </motion.div>

        {/* Progress Percentage */}
        <motion.span 
          className="font-mono text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {progress}%
        </motion.span>

        {/* Tech Code Greetings */}
        <div className="h-6 mt-4">
          <AnimatePresence mode="wait">
            <motion.p
              key={textIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.8, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="font-mono text-sm text-cyan-400"
            >
              {greetings[textIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Outer Progress bar */}
        <div className="w-64 h-[2px] mt-8 bg-blue-950 rounded-full overflow-hidden relative">
          <motion.div 
            className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-500"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeInOut" }}
          ></motion.div>
        </div>
        
        <p className="mt-4 text-xs font-medium tracking-widest uppercase text-slate-500">
          Loading Portfolio
        </p>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
