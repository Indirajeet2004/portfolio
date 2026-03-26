import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';

export default function SkillsCabinet() {
  return (
    <section id="skills" className="py-24 border-b border-walnut/30">
      <div className="flex items-center justify-between mb-16">
        <h2 className="text-3xl font-serif text-parchment flex items-center gap-4 tracking-wide">
          <span className="text-bronze text-sm font-sans">-</span>
          Apothecary of Skills
          <span className="text-bronze text-sm font-sans">-</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {portfolioData.skills.map((skillGroup, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="group relative border border-walnut/50 bg-panel/80 p-6 flex flex-col items-center justify-center min-h-[200px] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_15px_rgba(217,119,54,0.08)] hover:bg-panel"
          >
            {/* Drawer handle ornament */}
            <div className="w-12 h-1.5 mb-6 border-t border-b border-walnut/50 rounded-[1px] group-hover:border-bronze/40 transition-colors"></div>
            
            <h3 className="font-serif text-bronze tracking-widest uppercase text-[10px] mb-6 text-center">
              {skillGroup.category}
            </h3>
            
            <div className="w-full flex-1 flex flex-col items-center justify-center gap-3 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
              {skillGroup.items.map(item => (
                <span key={item} className="font-sans text-sm text-parchment text-center tracking-wide">
                  {item}
                </span>
              ))}
            </div>

            {/* Brass corner studs */}
            <div className="absolute top-2 left-2 w-1 h-1 bg-walnut/40 rounded-full group-hover:bg-bronze/50 transition-colors"></div>
            <div className="absolute top-2 right-2 w-1 h-1 bg-walnut/40 rounded-full group-hover:bg-bronze/50 transition-colors"></div>
            <div className="absolute bottom-2 left-2 w-1 h-1 bg-walnut/40 rounded-full group-hover:bg-bronze/50 transition-colors"></div>
            <div className="absolute bottom-2 right-2 w-1 h-1 bg-walnut/40 rounded-full group-hover:bg-bronze/50 transition-colors"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
