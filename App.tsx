import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import EducationCertifications from './components/EducationCertifications';
import Contact from './components/Contact';
import Background from './components/Background';

const App: React.FC = () => {
  return (
    <div className="min-h-screen text-gray-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-100 relative">
      <Background />
      <Navbar />
      <main className="flex flex-col relative z-10">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <EducationCertifications />
        <Contact />
      </main>
      
      <footer className="py-8 border-t border-white/5 bg-surface/50 backdrop-blur-sm text-center relative z-10">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Nikhil P Marihal. All rights reserved.
        </p>
        <p className="text-gray-600 text-xs mt-2">
          Built with React & Tailwind
        </p>
      </footer>
    </div>
  );
};

export default App;