import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import SeasonalOrnament from '../ambient/SeasonalOrnament';

export default function About() {
  const { profile } = portfolioData;

  return (
    <section id="about" className="py-24 border-b border-walnut/30">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
      >
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-serif text-parchment flex items-center gap-4 tracking-wide">
            <span className="text-bronze text-sm font-sans">-</span>
            The Chronicler's Note
            <span className="text-bronze text-sm font-sans">-</span>
          </h2>
        </div>

        {/* 3D Seasonal Ornament (Lazy Loaded) */}
        <SeasonalOrnament />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Narrative */}
          <div className="p-8 border border-walnut/40 bg-panel/50 relative group shadow-md shadow-black/20">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-bronze/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <p className="font-sans text-parchment/80 leading-relaxed mb-6">
              I am a student of Artificial Intelligence and Data Science at the National Engineering College. My work is driven by a fascination with how intelligent systems can be rendered with a sense of craftsmanship and permanence.
            </p>
            <p className="font-sans text-parchment/80 leading-relaxed">
              By merging rigorous data analytics with immersive, atmospheric interfaces, I aim to create digital tools that bridge the gap between complex logic and human-centric design. This archive is a living record of that pursuit.
            </p>
          </div>

          {/* Quick Facts */}
          <div className="p-8 border border-walnut/40 bg-panel/30 flex flex-col justify-center gap-6 shadow-md shadow-black/20">
            <div className="flex justify-between items-center border-b border-walnut/30 pb-4">
              <span className="text-[10px] uppercase tracking-[0.15em] text-bronze font-serif">Provenance</span>
              <span className="text-sm font-sans text-parchment/90">National Engineering College</span>
            </div>
            <div className="flex justify-between items-center border-b border-walnut/30 pb-4">
              <span className="text-[10px] uppercase tracking-[0.15em] text-bronze font-serif">Discipline</span>
              <span className="text-sm font-sans text-parchment/90">B.Tech AI & Data Science</span>
            </div>
            <div className="flex justify-between items-center border-b border-walnut/30 pb-4">
              <span className="text-[10px] uppercase tracking-[0.15em] text-bronze font-serif">Standing</span>
              <span className="text-sm font-sans text-parchment/90">CGPA 6.78</span>
            </div>
            <div className="flex justify-between items-center border-b border-walnut/30 pb-4">
              <span className="text-[10px] uppercase tracking-[0.15em] text-bronze font-serif">Curiosities</span>
              <span className="text-sm font-sans text-parchment/90">AI, Computer Vision, Frontend</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
