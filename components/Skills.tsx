import React from 'react';
import { SKILLS } from '../constants';
import { CheckCircle2 } from 'lucide-react';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Technical <span className="text-cyan-400">Skills</span></h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SKILLS.map((skillGroup) => (
            <div key={skillGroup.category} className="bg-surface p-8 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/10">
              <h3 className="text-2xl font-bold text-gray-200 mb-8">{skillGroup.category}</h3>
              <ul className="space-y-4">
                {skillGroup.items.map((item) => (
                  <li key={item} className="flex items-start text-gray-300 text-base font-medium">
                    <CheckCircle2 className="w-5 h-5 text-cyan-500 mt-0.5 mr-3 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;