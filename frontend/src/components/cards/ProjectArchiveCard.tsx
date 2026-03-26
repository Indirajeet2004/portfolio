import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { GithubIcon as Github } from '../icons/BrandIcons';

interface ProjectProps {
  project: {
    title: string;
    type?: string;
    summary: string;
    live?: string;
    doc?: string;
  };
  index: number;
}

export default function ProjectArchiveCard({ project, index }: ProjectProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="relative group border border-walnut/40 bg-panel/60 p-6 lg:p-8 flex flex-col transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(217,119,54,0.05)] h-full"
    >
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-amber/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      
      {/* Header */}
      <div className="mb-4 lg:mb-6 pb-4 lg:pb-6 border-b border-walnut/30 flex justify-between items-start">
        <div className="flex-1 mr-4">
          <h3 className="text-xl lg:text-2xl font-serif text-parchment mb-1 lg:mb-2 tracking-wide group-hover:text-amber transition-colors">{project.title}</h3>
          <p className="text-[9px] lg:text-[10px] font-sans uppercase tracking-[0.2em] text-bronze opacity-60">{project.type || "Archival Record"}</p>
        </div>
        <div className="flex gap-3 lg:gap-4 shrink-0">
          {project.doc && (
            <a href={project.doc} target="_blank" rel="noreferrer" className="text-parchment/40 hover:text-amber transition-colors" aria-label="Documentation">
              <Github size={18} />
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className="text-parchment/40 hover:text-amber transition-colors" aria-label="Live Demo">
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 text-xs lg:text-sm font-sans text-parchment/70 leading-relaxed mb-4">
        <p>{project.summary}</p>
      </div>

      {/* Footer / Interaction */}
      <div className="mt-auto pt-4 lg:pt-6 border-t border-walnut/20 flex justify-between items-center">
        <span className="text-[8px] lg:text-[9px] font-sans tracking-[0.25em] uppercase text-bronze/50 group-hover:text-bronze/80 transition-colors">Digital Foliogram</span>
        <div className="w-2 h-2 rounded-full bg-walnut/40 group-hover:bg-amber/40 transition-colors"></div>
      </div>
      
      {/* Archival corner accents */}
      <div className="absolute top-0 right-0 w-3 h-3 lg:w-4 lg:h-4 border-t border-r border-walnut/40 opacity-0 group-hover:opacity-100 transition-opacity delay-100"></div>
      <div className="absolute bottom-0 left-0 w-3 h-3 lg:w-4 lg:h-4 border-b border-l border-walnut/40 opacity-0 group-hover:opacity-100 transition-opacity delay-100"></div>
    </motion.div>
  );
}
