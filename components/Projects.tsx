import React from 'react';
import { PROJECTS } from '../constants';
import { ExternalLink, Github } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Featured <span className="text-cyan-400">Projects</span></h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {PROJECTS.map((project, index) => (
            <div key={index} className="group relative bg-surface rounded-2xl overflow-hidden border border-white/5 hover:border-cyan-500/50 transition-all duration-300 flex flex-col h-full hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20">
              <div className="p-10 flex-grow">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-gray-500 hover:text-white transition-colors"
                  >
                    <ExternalLink size={24} />
                  </a>
                </div>
                
                <p className="text-gray-300 mb-8 leading-relaxed text-lg font-medium">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-3 mt-auto">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="px-4 py-1.5 text-sm font-semibold rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 transition-transform duration-200 hover:scale-110 cursor-default">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="px-10 py-5 bg-black/20 border-t border-white/5 flex justify-between items-center">
                 <span className="text-base text-gray-500 font-medium">View Code</span>
                 <a href={project.link} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-cyan-400">
                    <Github size={20} />
                 </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;