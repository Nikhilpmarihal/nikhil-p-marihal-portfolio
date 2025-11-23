import React from 'react';
import { EXPERIENCE } from '../constants';
import { Briefcase } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Professional <span className="text-cyan-400">Experience</span></h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"></div>
        </div>

        <div className="relative border-l-2 border-gray-800 ml-3 md:ml-6 space-y-16">
          {EXPERIENCE.map((exp, index) => (
            <div key={index} className="relative pl-8 md:pl-12">
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-cyan-500"></div>
              
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6">
                <div>
                  <h3 className="text-3xl font-bold text-white">{exp.role}</h3>
                  <div className="flex items-center text-cyan-400 mt-2">
                    <Briefcase className="w-5 h-5 mr-2" />
                    <span className="text-xl font-semibold">{exp.company}</span>
                  </div>
                </div>
                <span className="text-base text-gray-400 font-mono font-medium mt-3 sm:mt-0 bg-surface px-4 py-1.5 rounded-full border border-white/5 inline-block">
                  {exp.period}
                </span>
              </div>
              
              <div className="bg-surface p-8 rounded-xl border border-white/5 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/10 hover:border-cyan-500/20">
                <ul className="list-disc list-inside space-y-3 text-gray-300">
                  {exp.description.map((desc, i) => (
                    <li key={i} className="leading-relaxed text-lg font-medium">
                      <span className="-ml-2">{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;