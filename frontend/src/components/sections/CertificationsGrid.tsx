import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Award } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export default function CertificationsGrid() {
  return (
    <section id="certifications" className="py-24 border-b border-walnut/30">
      <div className="flex items-center justify-between mb-16">
        <h2 className="text-3xl font-serif text-parchment flex items-center gap-4 tracking-wide">
          <span className="text-bronze text-sm font-sans">-</span>
          Archival Records
          <span className="text-bronze text-sm font-sans">-</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolioData.certifications.map((cert, index) => (
          <motion.a
            href={cert.url}
            target="_blank"
            rel="noreferrer"
            key={index}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group block relative border border-walnut/40 bg-panel/80 p-6 flex flex-col justify-between h-56 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(217,119,54,0.1)] hover:bg-panel hover:border-amber/40"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-8 h-8 rounded-full border border-walnut/40 bg-walnut/10 flex items-center justify-center text-bronze/70 group-hover:text-amber/80 group-hover:border-amber/50 group-hover:rotate-[5deg] transition-all duration-500">
                < Award size={14} strokeWidth={1.5} />
              </div>
            </div>

            <div className="flex-1 mt-2">
              <h3 className="font-serif text-parchment leading-tight tracking-wide group-hover:text-amber/90 transition-colors">
                {cert.title}
              </h3>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-walnut/20">
              <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-bronze/60 group-hover:text-bronze/90">
                Open Certificate
              </span>
              <ExternalLink size={14} className="text-bronze opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 duration-300 transition-all" />
            </div>

            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-walnut/40 opacity-0 group-hover:opacity-50 transition-opacity"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-walnut/40 opacity-0 group-hover:opacity-50 transition-opacity"></div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
