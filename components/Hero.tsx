import React from 'react';
import { PROFILE } from '../constants';
import { Linkedin, Github, FileText, BrainCircuit } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-semibold mb-8 tracking-wide">
          <BrainCircuit className="w-4 h-4 mr-2" />
          Gemini Certified Student
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white mb-8">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">{PROFILE.name}</span>
        </h1>
        
        <p className="text-2xl md:text-3xl text-gray-300 mb-6 font-medium tracking-tight">
          {PROFILE.role}
        </p>
        
        <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
          {PROFILE.tagline}
        </p>

        <div className="flex justify-center space-x-6">
          <a 
            href={PROFILE.socials.linkedin} 
            target="_blank" 
            rel="noreferrer"
            className="p-4 rounded-full bg-surface border border-white/10 text-gray-400 hover:text-white hover:border-cyan-500 hover:bg-cyan-500/10 transition-all duration-300"
          >
            <Linkedin size={24} />
          </a>
          <a 
            href={PROFILE.socials.github} 
            target="_blank" 
            rel="noreferrer"
            className="p-4 rounded-full bg-surface border border-white/10 text-gray-400 hover:text-white hover:border-cyan-500 hover:bg-cyan-500/10 transition-all duration-300"
          >
            <Github size={24} />
          </a>
          <a 
            href={PROFILE.socials.medium} 
            target="_blank" 
            rel="noreferrer"
            className="p-4 rounded-full bg-surface border border-white/10 text-gray-400 hover:text-white hover:border-cyan-500 hover:bg-cyan-500/10 transition-all duration-300"
          >
            <FileText size={24} />
          </a>
        </div>

        <div className="mt-20 animate-bounce">
           <div className="w-6 h-10 rounded-full border-2 border-gray-600 flex justify-center mx-auto">
             <div className="w-1 h-2 bg-gray-400 rounded-full mt-2"></div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;