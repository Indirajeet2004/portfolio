import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';

export default function IntroPanel() {
  const { profile } = portfolioData;

  return (
    <section id="intro" className="min-h-[70vh] lg:min-h-[85vh] flex flex-col justify-center relative border-b border-walnut/30 pb-12 pt-8 lg:pt-24">
      <motion.div 
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="max-w-3xl"
      >
        <div className="flex items-center gap-4 mb-6 lg:mb-8">
          <div className="h-[1px] w-8 lg:w-12 bg-bronze/50"></div>
          <p className="font-serif text-bronze text-[10px] lg:text-xs tracking-[0.3em] lg:tracking-[0.4em] uppercase">
            Archive Introduction
          </p>
        </div>
        
        <h2 className="text-4xl sm:text-5xl md:text-7xl font-serif text-parchment mb-4 leading-tight tracking-tight">
          {profile.name}
        </h2>
        <h3 className="text-lg lg:text-xl font-serif text-bronze/70 mb-8 tracking-widest uppercase">
          {profile.title}
        </h3>
        <p className="text-sm lg:text-base font-sans text-parchment/60 leading-relaxed max-w-xl mb-10 lg:mb-12">
          This digital archive serves as a repository for the technical works, research, and intelligent systems developed by Indirajeet Narayan B. Filtered through the lens of a bygone era, yet built with modern engineering.
        </p>
        
        <div className="flex flex-wrap items-center gap-6 lg:gap-8 text-[10px] lg:text-[11px] font-sans tracking-[0.15em] uppercase text-parchment/40">
          <div className="flex flex-col gap-1">
            <span className="text-bronze/60">Stationed</span>
            <span className="text-parchment/60 whitespace-nowrap">Tamil Nadu, India</span>
          </div>
          <div className="hidden sm:block w-[1px] h-8 bg-walnut/50"></div>
          <div className="flex flex-col gap-1">
            <span className="text-bronze/60">Scholastic</span>
            <span className="text-parchment/60">B.Tech AI & DS</span>
          </div>
          <div className="hidden lg:block w-[1px] h-8 bg-walnut/50"></div>
          <div className="hidden lg:flex flex-col gap-1">
            <span className="text-bronze/60">Focus Aura</span>
            <span className="text-parchment/60">Frontend • AI • CV</span>
          </div>
        </div>

        <div className="mt-12 lg:mt-16 flex flex-wrap gap-4 lg:gap-6 items-center">
          <a href="#projects" className="px-6 py-3 bg-walnut/20 border border-bronze/40 text-parchment font-serif hover:bg-bronze hover:text-bg transition-all duration-300">
            View Projects
          </a>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="text-parchment/60 font-serif hover:text-amber transition-colors italic border-b border-walnut pb-1">
            Open Resume
          </a>
        </div>
      </motion.div>
    </section>
  );
}
