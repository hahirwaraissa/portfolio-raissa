import React from 'react';

const CourtBackground = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Grid Overlay */}
      <div className="absolute inset-0 grid-bg opacity-75"></div>
      
      {/* Radial Gradient Glowing Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-500/10 blur-[120px]"></div>
      <div className="absolute top-[40%] right-[10%] w-[30%] h-[40%] rounded-full bg-blue-500/5 blur-[150px]"></div>
      
      {/* Tech Code Pattern elements - small subtle floating text */}
      <div className="absolute top-20 left-10 font-mono text-[9px] text-blue-500/15 leading-relaxed hidden md:block">
        <div>class Developer &#123;</div>
        <div className="pl-4">constructor() &#123;</div>
        <div className="pl-8">this.name = 'HAHIRWA Raissa';</div>
        <div className="pl-8">this.skills = ['Java', 'C#', 'SQL'];</div>
        <div className="pl-8">this.focus = 'Web & Mobile Dev';</div>
        <div className="pl-4">&#125;</div>
        <div>&#125;</div>
      </div>

      <div className="absolute bottom-20 right-10 font-mono text-[9px] text-cyan-500/15 leading-relaxed text-right hidden md:block">
        <div>const mindbridge = new Project(&#123;</div>
        <div className="pr-4">type: "Mental Wellness Platform",</div>
        <div className="pr-4">tech: ["React", "Spring Boot"],</div>
        <div className="pr-4">achieved: true</div>
        <div>&#125;);</div>
      </div>
    </div>
  );
};

export default CourtBackground;
