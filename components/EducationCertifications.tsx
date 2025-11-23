import React from 'react';
import { EDUCATION, CERTIFICATIONS, AWARDS } from '../constants';
import { GraduationCap, Award, Medal, ExternalLink } from 'lucide-react';

const EducationCertifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: Education & Awards */}
          <div className="space-y-16">
            <div>
              <div className="flex items-center mb-8">
                <GraduationCap className="w-10 h-10 text-cyan-500 mr-4" />
                <h2 className="text-3xl font-bold text-white">Education</h2>
              </div>
              <div className="bg-surface p-10 rounded-2xl border border-white/5 relative overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/10 hover:border-cyan-500/20">
                <div className="absolute top-0 right-0 w-40 h-40 bg-blue-600/10 rounded-bl-full -mr-10 -mt-10"></div>
                <h3 className="text-2xl font-bold text-white">{EDUCATION.university}</h3>
                <p className="text-cyan-400 mt-3 text-lg font-semibold">{EDUCATION.degree}</p>
                <p className="text-gray-400 text-base font-medium mt-1">{EDUCATION.specialization}</p>
                <p className="text-gray-500 text-base font-medium mt-5">{EDUCATION.period}</p>
              </div>
            </div>

            <div>
              <div className="flex items-center mb-8">
                <Medal className="w-10 h-10 text-cyan-500 mr-4" />
                <h2 className="text-3xl font-bold text-white">Awards</h2>
              </div>
              <div className="space-y-5">
                {AWARDS.map((award, i) => (
                  <div key={i} className="flex items-center justify-between bg-surface p-5 rounded-xl border border-white/5 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-yellow-500/10 hover:border-yellow-500/20">
                    <div>
                      <p className="text-white font-bold text-lg">{award.title}</p>
                      <p className="text-base text-gray-500 font-medium">{award.year}</p>
                    </div>
                    <span className="px-4 py-1.5 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 rounded-full text-sm font-bold">
                      {award.details}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Certifications */}
          <div>
            <div className="flex items-center mb-8">
              <Award className="w-10 h-10 text-cyan-500 mr-4" />
              <h2 className="text-3xl font-bold text-white">Certifications</h2>
            </div>
            <div className="grid grid-cols-1 gap-5">
              {CERTIFICATIONS.map((cert, i) => (
                <a 
                  key={i} 
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-surface p-6 rounded-xl border border-white/5 hover:border-cyan-500/30 hover:bg-white/5 transition-all duration-300 flex items-center justify-between hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/10"
                >
                  <div className="flex items-center">
                    <div className="w-2.5 h-2.5 bg-cyan-500 rounded-full mr-5 group-hover:scale-150 transition-transform"></div>
                    <div>
                      <p className="text-gray-100 font-bold text-lg group-hover:text-white transition-colors">{cert.name}</p>
                      <p className="text-base text-gray-400 font-medium">{cert.provider}</p>
                    </div>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-600 group-hover:text-cyan-400 opacity-0 group-hover:opacity-100 transition-all" />
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default EducationCertifications;