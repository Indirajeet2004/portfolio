import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';

export default function EducationLedger() {
  const { education } = portfolioData.profile;

  return (
    <section id="education" className="py-24 border-b border-walnut/30">
      <div className="flex items-center justify-between mb-16">
        <h2 className="text-3xl font-serif text-parchment flex items-center gap-4 tracking-wide">
          <span className="text-bronze text-sm font-sans">-</span>
          Scholastic Ledger
          <span className="text-bronze text-sm font-sans">-</span>
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8 }}
        className="border border-walnut/50 bg-panel/60 p-1 shadow-md shadow-black/20"
      >
        <div className="border border-walnut/30 p-8 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b-2 border-walnut/50">
                <th className="py-4 px-2 font-serif text-[10px] uppercase tracking-[0.2em] text-bronze/80 w-1/3">Qualification</th>
                <th className="py-4 px-2 font-serif text-[10px] uppercase tracking-[0.2em] text-bronze/80 w-1/3">Institution</th>
                <th className="py-4 px-2 font-serif text-[10px] uppercase tracking-[0.2em] text-bronze/80 w-1/6">Period</th>
                <th className="py-4 px-2 font-serif text-[10px] uppercase tracking-[0.2em] text-bronze/80 w-1/6 text-right">Result</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-walnut/20 hover:bg-walnut/10 transition-colors group">
                <td className="py-6 px-2 font-serif text-parchment/90">{education.degree}</td>
                <td className="py-6 px-2 font-sans text-sm text-parchment/70 tracking-wide uppercase">{education.institution}</td>
                <td className="py-6 px-2 font-sans text-sm text-parchment/50 italic">{education.period}</td>
                <td className="py-6 px-2 font-serif text-bronze text-right group-hover:text-amber transition-colors">CGPA {education.cgpa}</td>
              </tr>
              <tr className="border-b border-walnut/20 hover:bg-walnut/10 transition-colors group">
                <td className="py-6 px-2 font-serif text-parchment/90">{education.hsc.degree}</td>
                <td className="py-6 px-2 font-sans text-sm text-parchment/70 tracking-wide uppercase">{education.hsc.institution}</td>
                <td className="py-6 px-2 font-sans text-sm text-parchment/50 italic">{education.hsc.period}</td>
                <td className="py-6 px-2 font-serif text-bronze text-right group-hover:text-amber transition-colors">{education.hsc.score}</td>
              </tr>
              <tr className="border-b border-walnut/20 hover:bg-walnut/10 transition-colors group">
                <td className="py-6 px-2 font-serif text-parchment/90">{education.sslc.degree}</td>
                <td className="py-6 px-2 font-sans text-sm text-parchment/70 tracking-wide uppercase">{education.sslc.institution}</td>
                <td className="py-6 px-2 font-sans text-sm text-parchment/50 italic">{education.sslc.period}</td>
                <td className="py-6 px-2 font-serif text-bronze text-right group-hover:text-amber transition-colors">{education.sslc.score}</td>
              </tr>
            </tbody>
          </table>
          <div className="mt-8 pt-4 border-t border-walnut/30 flex justify-between items-center opacity-40">
            <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-parchment">End of Record</span>
            <div className="flex-1 ml-4 border-b border-dashed border-walnut/50"></div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
