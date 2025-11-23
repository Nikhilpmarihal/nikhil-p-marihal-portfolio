import React from 'react';
import { PROFILE } from '../constants';
import { Mail, Linkedin, Github, FileText } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Connect <span className="text-cyan-400">With Me</span></h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mx-auto"></div>
        </div>

        <p className="text-gray-300 text-xl mb-12 max-w-3xl mx-auto font-medium">
          Feel free to reach out for collaborations, opportunities, or just to say hello!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {/* Email */}
          <a
            href={`mailto:${PROFILE.email}`}
            className="flex flex-col items-center justify-center p-10 bg-surface border border-white/5 rounded-2xl hover:border-cyan-500/30 transition-all duration-300 group hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/10"
          >
            <div className="w-14 h-14 bg-cyan-500/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-colors">
              <Mail className="w-7 h-7 text-cyan-400" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Email</h3>
            <span className="text-gray-400 text-base font-semibold group-hover:text-cyan-400 transition-colors">{PROFILE.email}</span>
          </a>

          {/* LinkedIn */}
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center p-10 bg-surface border border-white/5 rounded-2xl hover:border-blue-500/30 transition-all duration-300 group hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/10"
          >
            <div className="w-14 h-14 bg-blue-500/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
              <Linkedin className="w-7 h-7 text-blue-400" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">LinkedIn</h3>
            <span className="text-gray-400 text-base font-semibold group-hover:text-blue-400 transition-colors">Connect</span>
          </a>

          {/* GitHub */}
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center p-10 bg-surface border border-white/5 rounded-2xl hover:border-gray-500/30 transition-all duration-300 group hover:scale-[1.02] hover:shadow-lg hover:shadow-gray-500/10"
          >
            <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-white/20 transition-colors">
              <Github className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">GitHub</h3>
            <span className="text-gray-400 text-base font-semibold group-hover:text-white transition-colors">Follow</span>
          </a>

           {/* Medium */}
           <a
            href={PROFILE.socials.medium}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center p-10 bg-surface border border-white/5 rounded-2xl hover:border-yellow-500/30 transition-all duration-300 group hover:scale-[1.02] hover:shadow-lg hover:shadow-yellow-500/10"
          >
            <div className="w-14 h-14 bg-yellow-500/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-yellow-500/20 transition-colors">
              <FileText className="w-7 h-7 text-yellow-400" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Medium</h3>
            <span className="text-gray-400 text-base font-semibold group-hover:text-yellow-400 transition-colors">Read Articles</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;