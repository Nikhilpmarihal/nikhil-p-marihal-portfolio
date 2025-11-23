import React from 'react';

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 w-full h-full -z-50 bg-[#050505] overflow-hidden">
      {/* 1. Base Deep Space Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#09090b] to-[#000000]"></div>

      {/* 2. Cyber Grid (Perspective illusion) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.15]"></div>

      {/* 3. Neural Nodes / Data Stream Pattern */}
      <div className="absolute inset-0 opacity-[0.07]"
           style={{
             backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233b82f6' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
           }}
      ></div>

      {/* 4. Large Ambient Orbs (AI 'Thinking' Colors) */}
      <div className="absolute top-[-20%] left-[20%] w-[500px] h-[500px] bg-cyan-900/20 rounded-full blur-[128px] animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[20%] w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[128px] animate-pulse delay-700"></div>
      
      {/* 5. Central Spotlight / Glow to focus on content */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-cyan-900/10 to-transparent blur-3xl"></div>

      {/* 6. Subtle Floating Elements (Data Particles) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[15%] left-[10%] w-1 h-1 bg-cyan-400 rounded-full animate-ping opacity-20 duration-[3s]"></div>
        <div className="absolute top-[35%] right-[15%] w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse opacity-20 duration-[4s]"></div>
        <div className="absolute bottom-[20%] left-[20%] w-1 h-1 bg-white rounded-full animate-ping delay-1000 opacity-10 duration-[5s]"></div>
      </div>
    </div>
  );
};

export default Background;