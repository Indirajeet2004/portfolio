import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Leaf, Snowflake, Menu, X } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../icons/BrandIcons';
import { portfolioData } from '../../data/portfolioData';

export default function Sidebar() {
  const { profile } = portfolioData;
  const { season, toggleSeason } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const toggleDrawer = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full p-8 lg:p-10">
      {/* Seasonal Toggle & Close Button (Mobile) */}
      <div className="flex justify-between items-center mb-8 lg:mb-12">
        <button 
          onClick={toggleSeason}
          className="relative w-10 h-10 flex items-center justify-center rounded-full border border-walnut/40 bg-bg hover:border-amber/50 transition-colors group overflow-hidden"
          title={`Switch to ${season === 'autumn' ? 'Winter' : 'Autumn'}`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={season}
              initial={{ y: 15, opacity: 0, rotate: -45 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: -15, opacity: 0, rotate: 45 }}
              transition={{ duration: 0.3 }}
              className="text-amber"
            >
              {season === 'autumn' ? <Leaf size={18} /> : <Snowflake size={18} />}
            </motion.div>
          </AnimatePresence>
        </button>

        <button 
          onClick={toggleDrawer}
          className="lg:hidden text-parchment/60 hover:text-amber transition-colors"
        >
          <X size={24} />
        </button>
      </div>
      
      <div className="flex-grow">
        <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-full border-2 border-bronze/30 mb-6 lg:mb-8 overflow-hidden bg-walnut/20 shadow-[0_0_20px_rgba(217,119,54,0.15)] mx-auto lg:mx-0">
          <img 
            src={profile.image} 
            alt={profile.name} 
            className="w-full h-full object-cover grayscale brightness-90 contrast-110"
          />
        </div>

        <h1 className="text-3xl lg:text-4xl text-parchment font-serif mb-2 tracking-tight leading-tight text-center lg:text-left">
          {profile.name.split(' ').slice(0, -1).join(' ')} <br className="hidden lg:block" /> {profile.name.split(' ').slice(-1)}
        </h1>
        <p className="text-[10px] text-bronze uppercase tracking-[0.2em] mb-6 border-b border-walnut/50 pb-6 text-center lg:text-left">
          {profile.title}
        </p>
        
        <nav className="flex flex-col gap-4 lg:gap-5 font-serif text-lg tracking-wide items-center lg:items-start">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-parchment/50 hover:text-amber hover:translate-x-1 transition-transform duration-300"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>

      <div className="mt-8 lg:mt-auto flex flex-col gap-6 lg:gap-8">
        <div className="flex gap-6 text-parchment/40 justify-center lg:justify-start">
          <a href={`mailto:indirajeetnarayan@gmail.com`} className="hover:text-amber transition-colors"><Mail size={20} /></a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-amber transition-colors"><Github size={20} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-amber transition-colors"><Linkedin size={20} /></a>
        </div>

        <a 
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
          className="inline-block py-3 px-6 border border-bronze/30 text-bronze text-[9px] tracking-[0.2em] uppercase hover:bg-bronze hover:text-bg transition-all duration-500 w-full text-center font-sans font-bold"
        >
          Access Dossier
        </a>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Bar */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-panel/90 backdrop-blur-md border-b border-walnut/30 z-40 px-6 flex items-center justify-between">
        <span className="font-serif text-bronze tracking-widest text-sm uppercase">Archive Menu</span>
        <button onClick={toggleDrawer} className="text-parchment/60" aria-label="Toggle Menu">
          <Menu size={24} />
        </button>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleDrawer}
            className="lg:hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />
        )}
      </AnimatePresence>

      {/* Sidebar / Drawer */}
      <motion.aside 
        initial={false}
        animate={{ x: isOpen ? 0 : '-100%' }}
        className={`fixed left-0 top-0 bottom-0 w-72 sm:w-80 bg-panel border-r border-walnut z-[60] lg:translate-x-0 lg:z-20`}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      >
        <SidebarContent />
      </motion.aside>

      {/* Desktop Helper to ensure aside is visible */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 1024px) {
          aside { transform: translateX(0) !important; }
        }
      `}} />
    </>
  );
}
