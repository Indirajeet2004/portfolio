import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';

export default function InternshipTimeline() {
  return (
    <section id="experience" className="py-24 border-b border-walnut/30">
      <div className="flex items-center justify-between mb-16">
        <h2 className="text-3xl font-serif text-parchment flex items-center gap-4 tracking-wide">
          <span className="text-bronze text-sm font-sans">-</span>
          Field Work & Experience
          <span className="text-bronze text-sm font-sans">-</span>
        </h2>
      </div>

      <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-[1px] before:bg-gradient-to-b before:from-transparent before:via-walnut/40 before:to-transparent">
        {portfolioData.experience.map((exp, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
          >
            {/* Icon Center */}
            <div className="flex items-center justify-center w-4 h-4 rounded-full border border-walnut bg-panel text-bronze shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-md shadow-black/20 group-hover:border-amber/50 group-hover:shadow-[0_0_10px_rgba(217,119,54,0.2)] transition-all z-10">
            </div>
            
            {/* Display Card */}
            <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] p-8 border border-walnut/30 bg-panel/40 group-hover:border-walnut/60 transition-colors shadow-md shadow-black/20">
              <div className="flex flex-col mb-6">
                <span className="text-xs font-serif text-bronze italic mb-2 tracking-wider">{exp.duration}</span>
                <h3 className="text-xl font-serif text-parchment tracking-wide mb-1">{exp.role}</h3>
                <span className="text-sm font-sans text-parchment/50 uppercase tracking-widest">{exp.company}</span>
              </div>
              <p className="text-sm font-sans text-parchment/70 leading-relaxed mb-6">
                {exp.learnings}
              </p>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-walnut/20">
                {exp.applications.map(app => (
                  <span key={app} className="text-[9px] font-sans uppercase tracking-[0.2em] text-bronze/70 bg-walnut/10 px-2 py-1 border border-walnut/20">
                    {app}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
