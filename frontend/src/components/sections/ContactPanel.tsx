import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '../../data/profile';
import { Mail, MapPin, Phone } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../icons/BrandIcons';

export default function ContactPanel() {
  return (
    <section id="contact" className="py-24 border-b border-gothic-walnut/30">
      <div className="flex items-center justify-between mb-16">
        <h2 className="text-3xl font-serif text-gothic-parchment flex items-center gap-4 tracking-wide">
          <span className="text-gothic-bronze text-sm font-sans">-</span>
          Correspondence
          <span className="text-gothic-bronze text-sm font-sans">-</span>
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8 }}
        className="relative max-w-2xl mx-auto p-12 mt-12 border border-gothic-bronze/30 bg-gothic-panel shadow-2xl shadow-black/40 text-center flex flex-col items-center"
      >
        {/* Wax seal ornament placeholder */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-2 border-gothic-crimson/40 bg-gothic-panel flex items-center justify-center text-gothic-crimson/50 font-serif text-2xl shadow-[0_0_20px_rgba(138,51,36,0.3)] select-none">
          <span className="opacity-80">I</span>
        </div>

        <h3 className="font-serif text-2xl text-gothic-parchment mb-4 mt-6 tracking-wider">
          Open for Inquiry
        </h3>
        
        <p className="font-sans text-sm text-gothic-parchment/60 leading-relaxed max-w-md mb-12">
          Whether for a potential collaboration, technical discussion, or an intriguing opportunity, feel free to reach out. The archive remains open.
        </p>

        <div className="flex flex-col gap-4 w-full max-w-sm mb-12">
          <a href={`mailto:${profile.socials.email}`} className="flex items-center justify-center gap-3 py-4 border border-gothic-walnut/50 bg-gothic-walnut/5 hover:bg-gothic-walnut/20 hover:border-gothic-bronze/50 transition-all text-gothic-parchment/80 hover:text-gothic-amber group">
            <Mail size={16} className="text-gothic-bronze/70 group-hover:text-gothic-amber transition-colors" />
            <span className="font-sans text-sm tracking-wide">{profile.socials.email}</span>
          </a>
          
          <a href={`tel:${profile.socials.phone.replace(/\s+/g, '')}`} className="flex items-center justify-center gap-3 py-4 border border-gothic-walnut/50 bg-gothic-walnut/5 hover:bg-gothic-walnut/20 hover:border-gothic-bronze/50 transition-all text-gothic-parchment/80 hover:text-gothic-amber group">
            <Phone size={16} className="text-gothic-bronze/70 group-hover:text-gothic-amber transition-colors" />
            <span className="font-sans text-sm tracking-wide">{profile.socials.phone}</span>
          </a>
          
          <div className="flex justify-center gap-4">
            <a href={profile.socials.github} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3 border border-gothic-walnut/30 bg-gothic-walnut/5 hover:bg-gothic-walnut/20 hover:border-gothic-bronze/40 transition-all text-gothic-parchment/70 hover:text-gothic-amber group">
              <Github size={16} />
              <span className="text-xs uppercase tracking-widest font-sans">GitHub</span>
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3 border border-gothic-walnut/30 bg-gothic-walnut/5 hover:bg-gothic-walnut/20 hover:border-gothic-bronze/40 transition-all text-gothic-parchment/70 hover:text-gothic-amber group">
              <Linkedin size={16} />
              <span className="text-xs uppercase tracking-widest font-sans">LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="flex items-center gap-2 text-gothic-bronze/60 border-t border-gothic-walnut/30 pt-8 w-full justify-center">
          <MapPin size={14} />
          <span className="text-xs font-sans uppercase tracking-[0.2em]">{profile.location}</span>
        </div>

        {/* Framing corner lines */}
        <div className="absolute top-2 left-2 w-8 h-8 border-t border-l border-gothic-bronze/20"></div>
        <div className="absolute top-2 right-2 w-8 h-8 border-t border-r border-gothic-bronze/20"></div>
        <div className="absolute bottom-2 left-2 w-8 h-8 border-b border-l border-gothic-bronze/20"></div>
        <div className="absolute bottom-2 right-2 w-8 h-8 border-b border-r border-gothic-bronze/20"></div>
      </motion.div>

      {/* Footer spacer */}
      <div className="mt-40 mb-12 flex flex-col items-center justify-center opacity-30 gap-4">
        <div className="w-12 h-[1px] bg-gothic-bronze"></div>
        <span className="text-gothic-bronze font-serif text-[10px] tracking-[0.5em] uppercase">Archive Closed</span>
      </div>
    </section>
  );
}
